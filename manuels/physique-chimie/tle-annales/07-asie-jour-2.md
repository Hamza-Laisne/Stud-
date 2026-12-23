---
titre: Asie 2026, jour 2
niveau: Bac spécialité
matiere: physique-chimie
numero: 7
type: sujet
epreuve: bac
compte: 3 h 30 · 20 points · 3 exercices · calculatrice autorisée
objectifs: Tir d’un projectile | Décharge d’un condensateur | Interférences | Datation rubidium-strontium | Titrage du cuivre
---

<p class="src">Baccalauréat général, épreuve de spécialité physique-chimie, session 2026, sujet officiel 26-PYCJ2JA1.</p>

#### Exercice Jeu d’évasion {11 points}
Le jeu d’évasion, plus connu sous le nom *Escape Game* est un type de jeu de rôle grandeur nature scénarisé. Les joueurs évoluent généralement dans un lieu clos et thématisé en résolvant des énigmes dans un temps imparti pour accomplir la mission.
Le but de cet exercice est d’analyser trois situations pouvant être rencontrées dans un jeu d’évasion.


**Partie 1 – Cible à atteindre**

Une mission récurrente consiste à déverrouiller la porte de sortie d’une salle. Dans cette partie, l’ouverture de la porte se réalise lorsqu’un projectile lancé par la réplique miniature d’un canon pénètre une serrure et en débloque le mécanisme. Pour cela, les joueurs doivent régler la hauteur $H_{T}$ d’une table sur laquelle est posé le canon (figure 1). Cette hauteur peut varier entre 40 et 80 cm.

<figure class="fig off"><svg viewBox="0 0 318.1 178.4" style="width:302pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:07-canon.png" width="318.1" height="178.4"/></svg><figcaption>Figure 1 : Dessin d’ensemble (échelle non respectée)</figcaption></figure>



On étudie le mouvement du centre de masse M du projectile de masse $m$ dans le référentiel de la pièce supposé galiléen. On considère que lorsque le boulet est sorti du canon, il n’est soumis qu’à son poids (figure 2).

<figure class="fig off"><svg viewBox="0 0 390.4 184.0" style="width:351pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:07-schema.png" width="390.4" height="184.0"/></svg><figcaption>Figure 2 : Schéma détaillé de la situation</figcaption></figure>



**Données** :

- Intensité de la pesanteur : $g = 9{,}81$ m·s⁻²
- Masse du projectile : $m = 100$ g
- Angle d’inclinaison fixe du canon par rapport à l’horizontale : $α = 43{,}0$°
- Valeur de la vitesse initiale du projectile : $v_{0} = 5{,}60$ m·s⁻¹
- Distance entre la table et la serrure : $D = 3{,}00$ m
- Hauteur entre la sortie du canon et le dessus de la table : $H_{B} = 30{,}0$ cm
- Hauteur entre le sol et l’entrée de la serrure : $h_{C} = 1{,}00$ m
- Hauteur de la table : $H_{T}$
- Hauteur entre la sortie du canon et le sol : $H = H_{T} + H_{B}$


**Q1-** Exprimer les coordonnées du vecteur accélération du centre de masse M du projectile en appliquant la deuxième loi de Newton.

**Q2-** Montrer que les équations horaires de son mouvement sont :

$$\overrightarrow{\mathrm{OM}}(t) \begin{cases} x(t) = v_0 \cdot \cos(\alpha) \cdot t \\ z(t) = -\dfrac{1}{2} \cdot g \cdot t^2 + v_0 \cdot \sin(\alpha) \cdot t + H \end{cases}$$


**Q3-** En déduire que l’équation de la trajectoire du centre de masse M peut s’écrire :

$$z(x) = -\dfrac{g}{2 \cdot v_0^2 \cdot \cos^2(\alpha)} \cdot x^2 + \tan(\alpha) \cdot x + H$$

La serrure se débloque si le centre de masse M du projectile passe par le centre C de l’entrée de la serrure.

**Q4-** Déterminer et calculer la valeur de la hauteur $H_{T}$ de la table à régler pour débloquer la serrure.
*Pour répondre à cette question, le candidat est invité à prendre des initiatives et à présenter* *la démarche suivie, même si elle n’a pas abouti. La démarche est évaluée et nécessite* *d’être correctement présentée.*


**Partie 2 – Résistance à régler**

Pour obtenir un indice nécessaire à la poursuite du jeu, les joueurs doivent ouvrir un coffre-fort. Ce dernier ne s’ouvre que si l’aiguille d’une horloge initialement mise à 0 s’arrête sur la graduation 14 s du cadran.
La durée de rotation de l’aiguille est commandée par un circuit électrique dont le schéma est donné sur la figure 3 ci-après. L’objectif pour les participants est de déterminer la valeur $R$ du conducteur ohmique pour que l’aiguille se déplace pendant exactement 14 s. Ils choisissent $R$ grâce à une résistance variable. Tout échec réinitialise l'horloge à la position 0.

<figure class="fig off"><svg viewBox="0 0 304.3 117.3" style="width:274pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:07-circuit.png" width="304.3" height="117.3"/></svg><figcaption>Figure 3 : Schéma du circuit électrique</figcaption></figure>



Le condensateur est initialement chargé : sa tension vaut $U_{0} = 5{,}0$ V. À $t = 0$ s, on bascule l’interrupteur K de la position 1 à la position 2 : le condensateur de capacité $C = 47$ µF se décharge au travers d’un conducteur ohmique de résistance $R$ de valeur ajustable.
La rotation de l’aiguille débute lorsque $u_{C} = 4{,}0$ V et s’arrête lorsque $u_{C} = 1{,}0$ V.

**Q5-** Montrer que l’équation différentielle modélisant l’évolution de la tension $u_{C}$ aux bornes du condensateur lors de sa décharge s’écrit :

$$\dfrac{\mathrm{d}u_{\mathrm{C}}}{\mathrm{d}t} + \dfrac{1}{\tau} \, u_{\mathrm{C}} = 0$$

où $\tau$ est une constante de temps dont on donnera l’expression en fonction de $R$ et de $C$.

**Q6-** Vérifier que cette équation différentielle admet une solution de la forme :

$$u_{\mathrm{C}}(t) = A \cdot \exp\left(-\dfrac{t}{\tau}\right)$$

où $A$ est une constante dont on donnera l’expression en fonction des paramètres du circuit électrique.
La figure 4 représente des courbes de décharge obtenues expérimentalement pour différentes valeurs de $R$.

<figure class="fig off"><svg viewBox="0 0 394.1 192.5" style="width:374pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:07-courbes.png" width="394.1" height="192.5"/></svg><figcaption>Figure 4 : Courbes de décharge du condensateur de capacité <i>C</i> = 47 µF</figcaption></figure>




**Q7-** Déterminer laquelle des trois courbes de décharge (annotées $R_{1}$, $R_{2}$, $R_{3}$) correspond à la durée correcte de commande de rotation de l’aiguille pour ouvrir le coffre.
La démarche sera présentée sur la figure de l’**ANNEXE p. 11 À RENDRE AVEC LA** **COPIE**.

**Q8-** Déduire de la courbe choisie la valeur correspondante de la constante de temps de décharge $\tau$.
La démarche sera présentée sur la figure de l’**ANNEXE p. 11 À RENDRE AVEC LA** **COPIE**.

**Q9-** Calculer la valeur de la résistance $R$ du conducteur ohmique que les joueurs doivent choisir pour ouvrir le coffre.


**Partie 3 – Cellules à éclairer**

Cinq cellules photosensibles se trouvent dans le fond d’une boîte noire dans laquelle un laser rouge se propage. Le rayon lumineux y pénètre en traversant deux petites fentes d’écartement $b$ réglable une fois que l’obturateur coulissant est retiré (figure 5). Une alternance de zones sombres et lumineuses apparaît sur le fond de la boîte (figure 6). Une clé sera délivrée lorsque le centre de chaque cellule photosensible recevra la lumière du laser.

<figure class="fig off"><svg viewBox="0 0 468.3 133.3" style="width:412pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:07-boite.png" width="468.3" height="133.3"/></svg><figcaption>Figure 5 (à gauche) : Schéma du dispositif. Figure 6 (à droite) : Schéma du fond de la boîte</figcaption></figure>



Sur les figures 5 et 6, l’échelle n’est pas respectée.

**Données** :

- Valeur de la longueur d’onde du laser : $λ = 650$ nm
- Distance entre les fentes et les cellules photosensibles : $D = 30$ cm
- Distance entre le centre de la première cellule et celui de la cinquième : ℓ = 2,0 cm

- Expression de l’interfrange $i = \dfrac{\lambda \cdot D}{b}$



**Q10-** Nommer le phénomène physique responsable de l’existence de l’alternance des zones sombres et lumineuses sur le fond de la boîte.

**Q11-** Définir une interfrange $i$.

**Q12-** Déterminer la valeur de l’écartement $b$ des fentes à régler pour délivrer la clé.
*Pour répondre à cette question, le candidat est invité à prendre des initiatives et à présenter* *la démarche suivie, même si elle n’a pas abouti. La démarche est évaluée et nécessite* *d’être correctement présentée.*

**Annexe (questions Q7 et Q8) : courbes de décharge**

<figure class="fig off"><svg viewBox="0 0 567.5 291.2" style="width:443pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:07-annexe.png" width="567.5" height="291.2"/></svg></figure>


::: corrige
**Q1-** Le système est le projectile, étudié dans le référentiel de la pièce, supposé galiléen. Il n’est soumis qu’à son poids.
D’après la deuxième loi de Newton, $m \, \vec{g} = m \, \vec{a}$, donc $\vec{a} = \vec{g}$. L’axe (O$z$) est vertical vers le haut : $a_x = 0$ et $a_z = -g$.

**Q2-** *Vitesse.* On cherche les primitives de $a_x$ et $a_z$. À $t = 0$ s, $\vec{v}_0$ a pour coordonnées $v_0 \cdot \cos(\alpha)$ et $v_0 \cdot \sin(\alpha)$.
$v_x(t) = v_0 \cdot \cos(\alpha)$ et $v_z(t) = -g \cdot t + v_0 \cdot \sin(\alpha)$
*Position.* À $t = 0$ s, M est en $x = 0$ et $z = H$. On cherche de nouveau les primitives.
$x(t) = v_0 \cdot \cos(\alpha) \cdot t$ et $z(t) = -\dfrac{1}{2} \cdot g \cdot t^2 + v_0 \cdot \sin(\alpha) \cdot t + H$

**Q3-** On isole le temps : $t = \dfrac{x}{v_0 \cdot \cos(\alpha)}$. On le remplace dans $z(t)$.
$z(x) = -\dfrac{1}{2} \cdot g \cdot \dfrac{x^2}{v_0^2 \cdot \cos^2(\alpha)} + v_0 \cdot \sin(\alpha) \cdot \dfrac{x}{v_0 \cdot \cos(\alpha)} + H$
Comme $\dfrac{\sin(\alpha)}{\cos(\alpha)} = \tan(\alpha)$, on obtient $z(x) = -\dfrac{g}{2 \cdot v_0^2 \cdot \cos^2(\alpha)} \cdot x^2 + \tan(\alpha) \cdot x + H$.

**Q4-** Le projectile passe par C si $z(D) = h_{\mathrm{C}}$.
$H = h_{\mathrm{C}} + \dfrac{g \cdot D^2}{2 \cdot v_0^2 \cdot \cos^2(\alpha)} - \tan(\alpha) \cdot D$
$H = 1{,}00 + \dfrac{9{,}81 \times 3{,}00^2}{2 \times 5{,}60^2 \times \cos^2(43{,}0°)} - \tan(43{,}0°) \times 3{,}00 \approx 0{,}834$ m
$H_{\mathrm{T}} = H - H_{\mathrm{B}} = 0{,}834 - 0{,}300 = 0{,}534$ m
Il faut régler la table à environ **53 cm**. Cette hauteur est bien comprise entre 40 cm et 80 cm.

**Q5-** L’interrupteur est en position 2. D’après la loi des mailles, $u_{\mathrm{C}} + u_{\mathrm{R}} = 0$.
Loi d’Ohm : $u_{\mathrm{R}} = R \cdot i$. Pour le condensateur : $i = C \cdot \dfrac{\mathrm{d}u_{\mathrm{C}}}{\mathrm{d}t}$.
Donc $u_{\mathrm{C}} + R \cdot C \cdot \dfrac{\mathrm{d}u_{\mathrm{C}}}{\mathrm{d}t} = 0$. On divise par $R \cdot C$ : $\dfrac{\mathrm{d}u_{\mathrm{C}}}{\mathrm{d}t} + \dfrac{1}{\tau} \, u_{\mathrm{C}} = 0$ avec $\tau = R \cdot C$.

**Q6-** On dérive la solution proposée : $\dfrac{\mathrm{d}u_{\mathrm{C}}}{\mathrm{d}t} = -\dfrac{A}{\tau} \cdot \exp\left(-\dfrac{t}{\tau}\right)$.
$\dfrac{\mathrm{d}u_{\mathrm{C}}}{\mathrm{d}t} + \dfrac{1}{\tau} \, u_{\mathrm{C}} = -\dfrac{A}{\tau} \cdot \exp\left(-\dfrac{t}{\tau}\right) + \dfrac{A}{\tau} \cdot \exp\left(-\dfrac{t}{\tau}\right) = 0$ : l’équation est vérifiée.
À $t = 0$ s, $u_{\mathrm{C}}(0) = A$. Le condensateur est chargé sous la tension $U_0$, donc $A = U_0$, soit $5{,}0$ V.

**Q7-** On relève sur chaque courbe les dates où $u_{\mathrm{C}} = 4{,}0$ V et $u_{\mathrm{C}} = 1{,}0$ V.

<table class="tab "><tr><th>Courbe</th><th>$u_{\mathrm{C}} = 4{,}0$ V</th><th>$u_{\mathrm{C}} = 1{,}0$ V</th><th>Durée</th></tr><tr><td>$R_1$</td><td>2,2 s</td><td>16,2 s</td><td>14 s</td></tr><tr><td>$R_2$</td><td>1 s</td><td>7,5 s</td><td>6,5 s</td></tr><tr><td>$R_3$</td><td>3,7 s</td><td>26,5 s</td><td>environ 23 s</td></tr></table>

La bonne courbe est celle notée $R_1$ : l’aiguille tourne pendant $14$ s.

<figure class="fig off"><svg viewBox="0 0 394.1 192.5" style="width:276pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:07-courbes.png" width="394.1" height="192.5"/><path d="M20.6 70.7L40.0 70.7L40.0 173.9" fill="none" stroke="#C026D3" stroke-width="1.8" stroke-dasharray="5 3"/><path d="M20.6 148.1L163.4 148.1L163.4 173.9" fill="none" stroke="#C026D3" stroke-width="1.8" stroke-dasharray="5 3"/><defs><marker id="m7" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#C026D3"/></marker></defs><path d="M40.0 167.4H163.4" stroke="#C026D3" stroke-width="1.6" marker-start="url(#m7)" marker-end="url(#m7)"/><text x="170.4" y="168.2" text-anchor="start" font-size="12" font-weight="700" fill="#C026D3" stroke="#fff" stroke-width="3.5" paint-order="stroke">14 s</text></svg></figure>




**Q8-** À $t = \tau$, il reste $37$ % de la tension initiale : $u_{\mathrm{C}}(\tau) = 0{,}37 \times 5{,}0 = 1{,}85$ V.
Sur la courbe $R_1$, cette tension est atteinte à $\tau \approx 10$ s (tracé bleu ci-dessous).

<figure class="fig off"><svg viewBox="0 0 394.1 192.5" style="width:276pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:07-courbes.png" width="394.1" height="192.5"/><path d="M20.6 126.2L108.8 126.2L108.8 173.9" fill="none" stroke="#2F5BFF" stroke-width="1.8" stroke-dasharray="5 3"/><text x="214.5" y="60.4" text-anchor="start" font-size="12" font-weight="700" fill="#2F5BFF" stroke="#fff" stroke-width="3.5" paint-order="stroke">lecture : τ ≈ 10 s</text></svg></figure>




**Q9-** $R = \dfrac{\tau}{C} = \dfrac{10}{47 \times 10^{-6}} \approx 2{,}1 \times 10^5$ Ω, soit environ $210$ kΩ.

**Q10-** C’est le phénomène d’**interférences** de la lumière, produit par les deux fentes.

**Q11-** L’interfrange $i$ est la distance entre les centres de deux franges brillantes consécutives (ou de deux franges sombres consécutives).

**Q12-** Chaque cellule doit être au centre d’une frange brillante. Entre la première et la cinquième cellule, il y a $4$ interfranges.
$i = \dfrac{\ell}{4} = \dfrac{2{,}0}{4} = 0{,}50$ cm, soit $5{,}0 \times 10^{-3}$ m
$b = \dfrac{\lambda \cdot D}{i} = \dfrac{650 \times 10^{-9} \times 0{,}30}{5{,}0 \times 10^{-3}} = 3{,}9 \times 10^{-5}$ m
Il faut régler l’écartement des fentes à **39 µm**.

*À revoir : Terminale, chapitre 14 (deuxième loi de Newton) et chapitre 15 (champ uniforme) ; chapitre 25 (circuit RC) ; chapitre 22 (diffraction et interférences).*
:::

#### Exercice Datation {4 points}
En décembre 1972, le module lunaire de la mission Apollo 17 alunit dans la vallée Taurus-Littrow. L’une des missions des astronautes est de recueillir des échantillons de la croûte lunaire et de dépôts volcaniques. En effet, si les missions précédentes ont fait progresser les connaissances sur la Lune dans différents domaines, il subsiste néanmoins des interrogations sur sa structure interne, l’histoire de son évolution ou l’existence d’une activité volcanique récente.
L’objectif de cet exercice est d’exploiter les données obtenues lors de l’analyse d’un échantillon de roche lunaire rapporté lors de la mission Apollo 17 pour en déterminer l’âge.

**Données** :

- Écriture conventionnelle de noyaux atomiques :

<table class="tab "><tr><th>Noyau</th><th>Rubidium 86</th><th>Rubidium 87</th><th>Strontium 86</th><th>Strontium 87</th></tr><tr><td>Écriture conventionnelle</td><td>$\ce{^{86}_{37}Rb}$</td><td>$\ce{^{87}_{37}Rb}$</td><td>$\ce{^{86}_{38}Sr}$</td><td>$\ce{^{87}_{38}Sr}$</td></tr></table>


- Demi-vie du rubidium 87 : $t_{\mathrm{1/2}} = 4{,}88\times 10^{10}$ ans

Une analyse des minéraux présents dans l’échantillon de roche lunaire a décelé la présence de noyaux de rubidium 87, de strontium 86 et de strontium 87.


**Q1-** Choisir, en justifiant, la paire de noyaux atomiques isotopes parmi celles données ci-après : ($\ce{^{86}_{37}Rb}$ ; $\ce{^{86}_{38}Sr}$) ou ($\ce{^{86}_{38}Sr}$ ; $\ce{^{87}_{38}Sr}$).

Le rubidium 87 se désintègre spontanément en strontium 87 qui est un noyau stable.

**Q2-** Écrire l’équation de la réaction de désintégration du rubidium 87 en strontium 87.

**Q3-** En déduire le nom de la particule émise et le type de radioactivité mis en jeu.
Le nombre $N$ ($\ce{^{87}_{37}Rb}$) de noyaux de rubidium 87 contenu dans un minéral de roche suit la loi de décroissance radioactive :

$$N(\ce{^{87}_{37}Rb}) = N_0(\ce{^{87}_{37}Rb}) \times \exp(-\lambda \cdot t) \quad \text{(relation 1)}$$

où $λ$ est la constante radioactive du rubidium 87 et $N_{0}$ ($\ce{^{87}_{37}Rb}$) est le nombre de noyaux de rubidium 87 initialement présent dans le minéral.

**Q4-** Donner une définition du temps de demi-vie $t_{\mathrm{1/2}}$ d’un isotope radioactif.


**Q5-** Montrer, à partir de la relation 1, que le temps de demi-vie $t_{1/2}$ et la constante radioactive $\lambda$ sont liés par la relation : $\lambda = \dfrac{\ln(2)}{t_{1/2}}$.


Dans le minéral isolé étudié, la teneur en rubidium 87 diminue au cours du temps et celle en strontium 87 augmente. Le strontium 86, qui n’est pas radioactif, reste stable et est utilisé comme isotope de référence. L’analyse de huit échantillons de la roche lunaire rapportée de la mission Apollo 17 a permis d’obtenir huit valeurs de rapports isotopiques. La figure 1 ci-après représente l’évolution du rapport $\mathbf{y} = \dfrac{N(\ce{^{87}_{38}Sr})}{N(\ce{^{86}_{38}Sr})}$ en fonction du rapport $\mathbf{x} = \dfrac{N(\ce{^{87}_{37}Rb})}{N(\ce{^{86}_{38}Sr})}$ pour ces huit échantillons.


<figure class="fig off"><svg viewBox="0 0 302.4 259.7" style="width:257pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:07-isochrone.png" width="302.4" height="259.7"/></svg></figure>




<p class="fleg">Figure 1 : Évolution du rapport $\mathbf{y} = \dfrac{N(\ce{^{87}_{38}Sr})}{N(\ce{^{86}_{38}Sr})}$ en fonction du rapport $\mathbf{x} = \dfrac{N(\ce{^{87}_{37}Rb})}{N(\ce{^{86}_{38}Sr})}$</p>


<p class="fleg">D’après https://ntrs.nasa.gov/api/citations/19940019585/downloads/19940019585.pdf</p>

La datation par la méthode rubidium – strontium repose sur l’exploitation de deux relations :

- l’équation de modélisation de l’évolution présentée sur la figure 1 :

$$\mathbf{y} = 0{,}0650 \times \mathbf{x} + 0{,}6990$$


- la relation théorique entre les rapports isotopiques :

$$\dfrac{N(\ce{^{87}_{38}Sr})}{N(\ce{^{86}_{38}Sr})} = \left(\exp(\lambda \cdot t_{\mathrm{R}}) - 1\right) \times \dfrac{N(\ce{^{87}_{37}Rb})}{N(\ce{^{86}_{38}Sr})} + \dfrac{N_0(\ce{^{87}_{38}Sr})}{N_0(\ce{^{86}_{38}Sr})}$$

où $t_{R}$ est l’âge de la roche contenant les minéraux étudiés et $λ$ est la constante radioactive du rubidium 87.

**Q6-** Déterminer l’âge $t_{R}$ de la roche prélevée sur la Lune en exploitant l’ensemble des données ci-dessus. Commenter.
*Pour répondre à cette question, le candidat est invité à prendre des initiatives et à présenter* *la démarche suivie, même si elle n’a pas abouti. La démarche est évaluée et nécessite* *d’être correctement présentée.*

::: corrige
**Q1-** Deux noyaux isotopes ont le même numéro atomique $Z$ et des nombres de nucléons $A$ différents. C’est le cas de la paire ($\ce{^{86}_{38}Sr}$ ; $\ce{^{87}_{38}Sr}$) : $Z = 38$ pour les deux.

**Q2-** $\ce{^{87}_{37}Rb -> ^{87}_{38}Sr + ^{0}_{-1}e}$
On vérifie les lois de conservation : $87 = 87 + 0$ et $37 = 38 - 1$.

**Q3-** La particule émise est un **électron** : c’est une radioactivité **β⁻**.

**Q4-** Le temps de demi-vie $t_{1/2}$ est la durée au bout de laquelle la moitié des noyaux radioactifs initialement présents se sont désintégrés.

**Q5-** À $t = t_{1/2}$, il reste la moitié des noyaux : $N(t_{1/2}) = \dfrac{N_0}{2}$.
D’après la relation 1, $\dfrac{N_0}{2} = N_0 \times \exp(-\lambda \cdot t_{1/2})$, donc $\exp(-\lambda \cdot t_{1/2}) = \dfrac{1}{2}$.
On prend le logarithme népérien : $-\lambda \cdot t_{1/2} = -\ln(2)$, donc $\lambda = \dfrac{\ln(2)}{t_{1/2}}$.

**Q6-** *Comparaison des deux relations.* La relation théorique s’écrit $\mathbf{y} = (\exp(\lambda \cdot t_{\mathrm{R}}) - 1) \times \mathbf{x} + \text{constante}$. Le coefficient directeur de la droite est donc $\exp(\lambda \cdot t_{\mathrm{R}}) - 1 = 0{,}0650$.
*Âge de la roche.* $\exp(\lambda \cdot t_{\mathrm{R}}) = 1{,}0650$, donc $\lambda \cdot t_{\mathrm{R}} = \ln(1{,}0650)$.
$t_{\mathrm{R}} = \dfrac{\ln(1{,}0650)}{\lambda} = \dfrac{\ln(1{,}0650)}{\ln(2)} \times t_{1/2} = \dfrac{\ln(1{,}0650)}{\ln(2)} \times 4{,}88 \times 10^{10} \approx 4{,}43 \times 10^9$ ans
*Commentaire.* La roche a environ **4,4 milliards d’années**. Elle est presque aussi vieille que le système solaire (environ $4{,}6$ milliards d’années) : elle s’est formée peu après la Lune. Cet échantillon ne prouve donc pas une activité volcanique récente.

*À revoir : Terminale, chapitre 6 (transformations nucléaires).*
:::

#### Exercice Phytoremédiation {5 points}
La phytoremédiation est une technique qui offre une alternative pour réhabiliter des terrains agricoles. Elle utilise des cycles de culture de plantes spécifiques pour dépolluer un sol contaminé. Souhaitant cultiver sa vigne selon les principes de l’agriculture biologique, un viticulteur sème des plantes « phytoextractrices » afin de diminuer la quantité en cuivre présente dans son sol.
L'objectif de cet exercice est de déterminer le nombre de cycles de culture des plantes que doit réaliser le viticulteur pour atteindre la teneur limite en cuivre acceptable pour l’agriculture biologique.

**Données** :

- Masse molaire du cuivre : $M$(Cu) = 63,5 g·mol⁻¹
- Teneur limite maximale en cuivre dans un sol pour l’agriculture biologique selon l’Union européenne : $m_{t} = 150$ mg par kg de terre
- Masse de cuivre extraite par les plantes par cycle de culture : $m_{e} = 90$ mg par kg de terre

**Document – Protocole d’analyse**

- Un échantillon de 1 kg de terre contenant le cuivre est immergé dans 1 L d’eau. Après filtration, on obtient 1 L d’une solution notée S₀.
- On prélève un volume $V_{1} = 50{,}0$ mL de la solution S₀ que l’on place dans un erlenmeyer. On y ajoute une solution d’iodure de potassium (K⁺(aq), I⁻(aq)) en excès. Il se forme un précipité d’iodure de cuivre CuI(s) selon l’équation de réaction :

$$\ce{2 Cu^2+(aq) + 4 I^-(aq) -> 2 CuI(s) + I2(aq)}$$


- Le diiode I₂(aq) formé par la réaction précédente est titré par une solution de thiosulfate de sodium (2 Na⁺(aq), S₂O₃²⁻(aq)) de concentration en quantité de matière $c_{2} = 2{,}0\times 10^{-2}$ mol∙L⁻¹. L’équation de la réaction support du titrage s’écrit :

$$\ce{I2(aq) + 2 S2O3^2-(aq) -> 2 I^-(aq) + S4O6^2-(aq)}$$

Le volume de solution titrante versé pour atteindre l’équivalence est $V_{E} = 15{,}0$ mL.

**Q1-** Définir l’équivalence d’un titrage.

**Q2-** Déterminer, en justifiant, l’oxydant et le réducteur intervenant lors du titrage du diiode I₂ par les ions thiosulfate S₂O₃²⁻.

**Q3-** Donner, à l’équivalence, la relation entre la quantité de matière de diiode $n_{1}$(I₂) et la quantité de matière des ions thiosulfate $n_{E}$ (S₂O₃²⁻).

**Q4-** Écrire la relation entre la quantité de matière de diiode formée $n_{1}$ (I₂) et celle des ions cuivre $n_{0}$ (Cu²⁺) présents dans le volume $V_{1}$. On pourra utiliser un tableau d’avancement.

**Q5-** En déduire que la valeur de la quantité de matière d’ions cuivre contenue dans le volume $V_{1}$ est $n_{0}$ (Cu²⁺) = $3{,}0\times 10^{-4}$ mol.

**Q6-** Calculer la valeur de la masse $m$(Cu²⁺) de cuivre présent dans 1 kg de terre viticole analysée.

**Q7-** Déterminer la valeur du nombre minimum $N_{\mathrm{min}}$ de cycles de culture à réaliser pour atteindre la teneur limite en cuivre pour l’agriculture biologique.
*Pour répondre à cette question, le candidat est invité à prendre des initiatives et à présenter* *la démarche suivie, même si elle n’a pas abouti. La démarche est évaluée et nécessite* *d’être correctement présentée.*

::: corrige
**Q1-** L’équivalence est l’état du système pour lequel les réactifs du titrage ont été introduits dans les proportions stœchiométriques. Les deux réactifs sont alors totalement consommés.

**Q2-** $\ce{I2 + 2 e- -> 2 I-}$ : le diiode $\ce{I2}$ gagne des électrons, c’est l’**oxydant**.
$\ce{2 S2O3^2- -> S4O6^2- + 2 e-}$ : l’ion thiosulfate $\ce{S2O3^2-}$ cède des électrons, c’est le **réducteur**.

**Q3-** D’après l’équation du titrage, à l’équivalence : $n_1(\ce{I2}) = \dfrac{n_{\mathrm{E}}(\ce{S2O3^2-})}{2}$.

**Q4-** Les ions iodure sont en excès : tous les ions cuivre réagissent. D’après l’équation, il faut $2$ ions $\ce{Cu^2+}$ pour former $1$ molécule de $\ce{I2}$ : $n_1(\ce{I2}) = \dfrac{n_0(\ce{Cu^2+})}{2}$.

**Q5-** Les deux relations donnent $n_0(\ce{Cu^2+}) = n_{\mathrm{E}}(\ce{S2O3^2-}) = c_2 \times V_{\mathrm{E}}$.
$n_0(\ce{Cu^2+}) = 2{,}0 \times 10^{-2} \times 15{,}0 \times 10^{-3} = 3{,}0 \times 10^{-4}$ mol

**Q6-** Le cuivre de $1$ kg de terre se trouve dans $1$ L de solution S₀, et on a prélevé $50{,}0$ mL : il y en a $\dfrac{1\,000}{50{,}0} = 20$ fois plus dans $1$ L.
$n(\ce{Cu^2+}) = 20 \times 3{,}0 \times 10^{-4} = 6{,}0 \times 10^{-3}$ mol
$m(\ce{Cu^2+}) = n \times M(\ce{Cu}) = 6{,}0 \times 10^{-3} \times 63{,}5 \approx 0{,}38$ g, soit environ $380$ mg par kg de terre.

**Q7-** Il faut retirer au moins $m - m_{\mathrm{t}} = 381 - 150 = 231$ mg de cuivre par kg de terre. Chaque cycle en retire $m_{\mathrm{e}} = 90$ mg.
$N = \dfrac{231}{90} \approx 2{,}6$. Le nombre de cycles est un entier : il faut au moins **$N_{\mathrm{min}} = 3$ cycles**.
*Vérification.* Après $2$ cycles, il reste $381 - 2 \times 90 = 201$ mg par kg, c’est trop. Après $3$ cycles, il reste $381 - 3 \times 90 = 111$ mg par kg, moins que $150$ mg.

*À revoir : 1re, chapitre 4 (avancement) et chapitre 6 (titrage colorimétrique).*
:::
