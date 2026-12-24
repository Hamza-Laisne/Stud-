---
titre: Écoulement d’un fluide
niveau: Terminale spécialité
matiere: physique-chimie
numero: 17
objectifs: Expliquer et calculer la poussée d’Archimède | Utiliser la conservation du débit volumique | Exploiter la relation de Bernoulli | Expliquer l’effet Venturi
---

## Le cours

### 1. La poussée d’Archimède

::: prop Origine
Dans un fluide au repos, la **pression augmente avec la profondeur**. Les forces pressantes sont donc plus grandes sur le bas d’un objet immergé que sur le haut. Leur somme n’est pas nulle : c’est la poussée d’Archimède.
:::

<figure class="fig"><svg viewBox="0 0 350 184" width="350" height="184" font-family="Inter"><rect x="30" y="34" width="180" height="140" fill="#CFE4FF"/><path d="M30 16V174H210V16" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><line x1="30.0" y1="34.0" x2="210.0" y2="34.0" stroke="#2F5BFF" stroke-width="1.6"/><rect x="90.0" y="74.0" width="60.0" height="56.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><text x="52.0" y="164.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">fluide</text><line x1="102.0" y1="56.0" x2="102.0" y2="70.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="102.0,73.0 104.9,66.6 99.1,66.6" fill="#FF5A4E"/><line x1="120.0" y1="56.0" x2="120.0" y2="70.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="120.0,73.0 122.9,66.6 117.1,66.6" fill="#FF5A4E"/><line x1="138.0" y1="56.0" x2="138.0" y2="70.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="138.0,73.0 140.9,66.6 135.1,66.6" fill="#FF5A4E"/><line x1="102.0" y1="164.0" x2="102.0" y2="134.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="102.0,131.0 99.1,137.4 104.9,137.4" fill="#FF5A4E"/><line x1="120.0" y1="164.0" x2="120.0" y2="134.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="120.0,131.0 117.1,137.4 122.9,137.4" fill="#FF5A4E"/><line x1="138.0" y1="164.0" x2="138.0" y2="134.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="138.0,131.0 135.1,137.4 140.9,137.4" fill="#FF5A4E"/><line x1="70.0" y1="84.0" x2="86.0" y2="84.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="89.0,84.0 82.6,81.1 82.6,86.9" fill="#FF5A4E"/><line x1="170.0" y1="84.0" x2="154.0" y2="84.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="151.0,84.0 157.4,86.9 157.4,81.1" fill="#FF5A4E"/><line x1="65.0" y1="102.0" x2="86.0" y2="102.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="89.0,102.0 82.6,99.1 82.6,104.9" fill="#FF5A4E"/><line x1="175.0" y1="102.0" x2="154.0" y2="102.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="151.0,102.0 157.4,104.9 157.4,99.1" fill="#FF5A4E"/><line x1="59.0" y1="120.0" x2="86.0" y2="120.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="89.0,120.0 82.6,117.1 82.6,122.9" fill="#FF5A4E"/><line x1="181.0" y1="120.0" x2="154.0" y2="120.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="151.0,120.0 157.4,122.9 157.4,117.1" fill="#FF5A4E"/><line x1="250.0" y1="150.0" x2="250.0" y2="79.0" stroke="#0E8F70" stroke-width="3"/><polygon points="250.0,76.0 245.5,86.0 254.5,86.0" fill="#0E8F70"/><text x="262.0" y="108.0" fill="#0E8F70" font-size="12.5" text-anchor="start" font-weight="700">résultante :</text><text x="262.0" y="124.0" fill="#0E8F70" font-size="12.5" text-anchor="start" font-weight="700">poussée</text><text x="262.0" y="140.0" fill="#0E8F70" font-size="12.5" text-anchor="start" font-weight="700">d’Archimède</text></svg></figure>


::: formule
Un objet immergé dans un fluide au repos subit une force $\vec{\Pi}$, **verticale**, dirigée **vers le haut**, de valeur égale au **poids du fluide déplacé** :

$$\vec{\Pi} = -\rho_{\text{fluide}} \times V \times \vec{g}$$

$V$ est le volume **immergé** (en m³) et $\rho_{\text{fluide}}$ la masse volumique du **fluide** (en kg/m³).
:::

::: prop Flotte ou coule ?
Pour un objet homogène entièrement immergé et lâché sans vitesse :
- si $\rho_{\text{objet}} > \rho_{\text{fluide}}$, il **coule** ;
- si $\rho_{\text{objet}} < \rho_{\text{fluide}}$, il **remonte**. Il flotte ensuite, en partie immergé, et la poussée compense alors son poids.
:::

### 2. Débit volumique

::: def
- Un écoulement est en **régime permanent** (ou stationnaire) si la vitesse en chaque point ne dépend pas du temps.
- Un fluide est **incompressible** si sa masse volumique est constante. C’est le cas d’un liquide.
:::

::: formule
Le **débit volumique** $D_V$ est le volume de fluide qui traverse une section par unité de temps :

$$D_V = \dfrac{V}{\Delta t} = S \times v$$

$D_V$ en m³·s⁻¹, $S$ (aire de la section) en m², $v$ en m·s⁻¹.
:::

::: formule Conservation du débit
Pour un fluide incompressible en régime permanent, le débit est le même dans toutes les sections d’une conduite :

$$S_1 \times v_1 = S_2 \times v_2$$
:::

<figure class="fig"><svg viewBox="0 0 360 118" width="360" height="118" font-family="Inter"><path d="M20 30.0H140L190 48.0H340V72.0H190L140 90.0H20Z" fill="#CFE4FF"/><path d="M20 30.0H140L190 48.0H340M20 90.0H140L190 72.0H340" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><line x1="46.0" y1="30.0" x2="46.0" y2="90.0" stroke="#FF5A4E" stroke-width="1.8" stroke-dasharray="4 3"/><text x="46.0" y="108.0" fill="#FF5A4E" font-size="13.5" text-anchor="middle" font-weight="700">S<tspan dy="4" font-size="74%">1</tspan><tspan dy="-4">​</tspan></text><line x1="312.0" y1="48.0" x2="312.0" y2="72.0" stroke="#FF5A4E" stroke-width="1.8" stroke-dasharray="4 3"/><text x="312.0" y="90.0" fill="#FF5A4E" font-size="13.5" text-anchor="middle" font-weight="700">S<tspan dy="4" font-size="74%">2</tspan><tspan dy="-4">​</tspan></text><line x1="56.0" y1="60.0" x2="87.0" y2="60.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="90.0,60.0 80.9,55.9 80.9,64.1" fill="#2F5BFF"/><text x="94.0" y="65.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">1</tspan></text><path d="M93.0 52.0H105.0M101.5 49.0L105.0 52.0L101.5 55.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="206.0" y1="60.0" x2="265.0" y2="60.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="268.0,60.0 258.9,55.9 258.9,64.1" fill="#2F5BFF"/><text x="272.0" y="65.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">2</tspan></text><path d="M271.0 52.0H283.0M279.5 49.0L283.0 52.0L279.5 55.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/></svg><figcaption>Quand la section diminue, la vitesse augmente.</figcaption></figure>


### 3. La relation de Bernoulli

::: formule
Pour un fluide incompressible, sans frottement, en régime permanent, le long d’une ligne de courant :

$$P + \dfrac{1}{2}\rho v^2 + \rho g z = \text{constante}$$

$P$ : pression (Pa) ; $\rho$ : masse volumique (kg·m⁻³) ; $v$ : vitesse (m·s⁻¹) ; $z$ : altitude (m), sur un axe orienté vers le haut. Cette relation est fournie dans les énoncés.
:::

::: rappel
Si le fluide est **au repos** ($v = 0$), on retrouve la loi de la statique des fluides : $P_A + \rho g z_A = P_B + \rho g z_B$.
:::

::: methode Utiliser la relation de Bernoulli
1. Choisir deux points A et B sur une même ligne de courant.
2. Lister ce que l’on connaît : à l’**air libre**, $P = P_{\text{atm}}$ ; à la surface d’un **grand réservoir**, $v \approx 0$ ; conduite **horizontale** : $z_A = z_B$.
3. Écrire $P_A + \dfrac{1}{2}\rho v_A^2 + \rho g z_A = P_B + \dfrac{1}{2}\rho v_B^2 + \rho g z_B$.
4. Compléter avec la conservation du débit si besoin.
:::

### 4. L’effet Venturi

::: prop
Dans une conduite **horizontale** qui se rétrécit, la vitesse augmente. D’après la relation de Bernoulli, $P + \dfrac{1}{2}\rho v^2$ est constant : la **pression diminue** là où la **vitesse est plus grande**.
:::

<figure class="fig"><svg viewBox="0 0 360 188" width="360" height="188" font-family="Inter"><path d="M20 100.0H140L190 118.0H340V142.0H190L140 160.0H20Z" fill="#CFE4FF"/><path d="M20 100.0H140L190 118.0H340M20 160.0H140L190 142.0H340" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><rect x="83" y="20.0" width="14" height="82" fill="#CFE4FF"/><line x1="83.0" y1="100.0" x2="83.0" y2="14.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="97.0" y1="100.0" x2="97.0" y2="14.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="83.0" y1="20.0" x2="97.0" y2="20.0" stroke="#2F5BFF" stroke-width="2"/><rect x="258" y="73.0" width="14" height="47" fill="#CFE4FF"/><line x1="258.0" y1="118.0" x2="258.0" y2="14.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="272.0" y1="118.0" x2="272.0" y2="14.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="258.0" y1="73.0" x2="272.0" y2="73.0" stroke="#2F5BFF" stroke-width="2"/><line x1="46.0" y1="100.0" x2="46.0" y2="160.0" stroke="#FF5A4E" stroke-width="1.8" stroke-dasharray="4 3"/><text x="46.0" y="178.0" fill="#FF5A4E" font-size="13.5" text-anchor="middle" font-weight="700">S<tspan dy="4" font-size="74%">1</tspan><tspan dy="-4">​</tspan></text><line x1="312.0" y1="118.0" x2="312.0" y2="142.0" stroke="#FF5A4E" stroke-width="1.8" stroke-dasharray="4 3"/><text x="312.0" y="160.0" fill="#FF5A4E" font-size="13.5" text-anchor="middle" font-weight="700">S<tspan dy="4" font-size="74%">2</tspan><tspan dy="-4">​</tspan></text><line x1="56.0" y1="130.0" x2="87.0" y2="130.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="90.0,130.0 80.9,125.9 80.9,134.1" fill="#2F5BFF"/><text x="94.0" y="135.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">1</tspan></text><path d="M93.0 122.0H105.0M101.5 119.0L105.0 122.0L101.5 125.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="206.0" y1="130.0" x2="265.0" y2="130.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="268.0,130.0 258.9,125.9 258.9,134.1" fill="#2F5BFF"/><text x="272.0" y="135.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">2</tspan></text><path d="M271.0 122.0H283.0M279.5 119.0L283.0 122.0L279.5 125.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/></svg><figcaption>Le niveau dans les tubes montre que la pression est plus faible dans la partie étroite.</figcaption></figure>


::: exemple Applications
Trompe à eau (aspiration), pulvérisateur, mesure de débit, cheminée qui tire mieux quand il y a du vent.
:::

## Exercices

*$g = 9{,}81$ m·s⁻². Masses volumiques (kg·m⁻³) : eau : $1{,}00 \times 10^3$ ; eau de mer : $1{,}03 \times 10^3$ ; air : 1,20. ${P_{\text{atm}} = 1{,}01 \times 10^5}$ Pa. Relation de Bernoulli : $P + \dfrac{1}{2}\rho v^2 + \rho g z = \text{constante}$.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. La poussée d’Archimède est verticale et dirigée vers le …
2. Sa valeur est égale au poids du … déplacé.
3. En régime permanent, le débit volumique d’un fluide incompressible est …
4. Dans un rétrécissement, la vitesse … et la pression …

::: corrige
1. haut
2. fluide
3. constant (le même dans toutes les sections)
4. augmente ; diminue
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. La poussée d’Archimède dépend de la masse de l’objet immergé.
2. L’air exerce aussi une poussée d’Archimède.
3. Si le diamètre d’un tuyau est divisé par $2$, la vitesse de l’eau est multipliée par $2$.
4. Un débit de $1$ m³·s⁻¹ est égal à $1\,000$ L·s⁻¹.

::: corrige
1. **Faux.** Elle dépend du volume **immergé** et du **fluide**.
2. **Vrai** : l’air est un fluide.
3. **Faux.** La section est divisée par $4$, donc la vitesse est multipliée par $4$.
4. **Vrai.**
:::

#### Exercice Calculer un débit {Échauffement}
Un robinet remplit un seau de $12$ L en $1{,}0$ min.
1. Calculer le débit volumique en L·min⁻¹, puis en m³·s⁻¹.
2. Combien de temps faut-il pour remplir une baignoire de $150$ L ?

::: corrige
1. $12$ L·min⁻¹ ; $\dfrac{12 \times 10^{-3}}{60} = 2{,}0 \times 10^{-4}$ m³·s⁻¹.
2. $\dfrac{150}{12} = 12{,}5$ min.
:::

#### Exercice Une boule dans l’eau {Échauffement}
Une boule d’acier de volume $2{,}0 \times 10^{-4}$ m³ et de masse $1{,}56$ kg est plongée entièrement dans l’eau.
1. Calculer la valeur de la poussée d’Archimède.
2. Calculer le poids de la boule.
3. La boule coule-t-elle ? Justifier.

::: corrige
1. $\Pi = 1{,}00 \times 10^3 \times 2{,}0 \times 10^{-4} \times 9{,}81 \approx 2{,}0$ N.
2. $P = 1{,}56 \times 9{,}81 \approx 15{,}3$ N.
3. Oui : son poids est plus grand que la poussée d’Archimède.
:::

### Niveau 2 · Appliquer

#### Exercice Le tuyau d’arrosage
De l’eau circule dans un tuyau de rayon $1{,}0$ cm avec un débit de $2{,}0 \times 10^{-4}$ m³·s⁻¹. La lance, au bout, a un rayon de $0{,}50$ cm.
1. Calculer la vitesse de l’eau dans le tuyau.
2. Calculer la vitesse à la sortie de la lance.
3. Quel est l’intérêt de la lance ?

::: corrige
1. $S_1 = \pi \times 0{,}010^2 \approx 3{,}14 \times 10^{-4}$ m² ; $v_1 = \dfrac{2{,}0 \times 10^{-4}}{3{,}14 \times 10^{-4}} \approx 0{,}64$ m·s⁻¹.
2. La section est $4$ fois plus petite : $v_2 = 4 \times 0{,}637 \approx 2{,}5$ m·s⁻¹.
3. L’eau sort plus vite, donc elle est projetée plus loin.
:::

#### Exercice Un iceberg
Un iceberg de volume total $V$ flotte sur la mer. Masse volumique de la glace : $9{,}2 \times 10^2$ kg·m⁻³.
1. Quelles forces s’exercent sur l’iceberg ? Quelle relation vérifient-elles ?
2. On note $V_i$ le volume immergé. Montrer que $\dfrac{V_i}{V} = \dfrac{\rho_{\text{glace}}}{\rho_{\text{mer}}}$.
3. Calculer ce rapport. Quel pourcentage du volume est visible ?

::: corrige
1. Le poids et la poussée d’Archimède (on néglige celle de l’air) ; l’iceberg est immobile, donc $\vec{P} + \vec{\Pi} = \vec{0}$.
2. $\rho_{\text{glace}}\,V g = \rho_{\text{mer}}\,V_i\,g$, d’où le résultat.
3. $\dfrac{9{,}2 \times 10^2}{1{,}03 \times 10^3} \approx 0{,}89$ : environ $11$ % du volume est visible.
:::

#### Exercice Vidange d’un réservoir
Un grand réservoir d’eau est ouvert à l’air libre. Un petit trou est percé $h = 1{,}8$ m sous la surface. On note A un point de la surface et B un point du jet, à la sortie du trou.
1. Que valent les pressions en A et en B ?
2. Pourquoi peut-on négliger la vitesse en A ?
3. Avec la relation de Bernoulli, montrer que $v_B = \sqrt{2 g h}$.
4. Calculer $v_B$.

::: corrige
1. $P_A = P_B = P_{\text{atm}}$ : les deux points sont au contact de l’air.
2. La surface du réservoir est très grande devant celle du trou : d’après la conservation du débit, le niveau descend très lentement.
3. $P_{\text{atm}} + \rho g z_A = P_{\text{atm}} + \dfrac{1}{2}\rho v_B^2 + \rho g z_B$, donc $v_B^2 = 2g(z_A - z_B) = 2gh$.
4. $v_B = \sqrt{2 \times 9{,}81 \times 1{,}8} \approx 5{,}9$ m·s⁻¹.
:::

#### Exercice Pression dans un rétrécissement
De l’eau circule dans une conduite horizontale. Dans la partie large, $v_1 = 1{,}0$ m·s⁻¹ et $P_1 = 1{,}50 \times 10^5$ Pa. Dans la partie étroite, la section est $3$ fois plus petite.
1. Calculer $v_2$.
2. Écrire la relation de Bernoulli entre les deux parties et la simplifier.
3. Calculer $P_2$.
4. Comment s’appelle ce phénomène ?

::: corrige
1. $v_2 = 3 \times 1{,}0 = 3{,}0$ m·s⁻¹.
2. $z_1 = z_2$ : $P_1 + \dfrac{1}{2}\rho v_1^2 = P_2 + \dfrac{1}{2}\rho v_2^2$.
3. $P_2 = P_1 - \dfrac{1}{2}\rho(v_2^2 - v_1^2) = 1{,}50 \times 10^5 - \dfrac{1}{2} \times 1{,}00 \times 10^3 \times (3{,}0^2 - 1{,}0^2) = 1{,}46 \times 10^5$ Pa.
4. L’effet Venturi.
:::

### Niveau 3 · Approfondir

#### Exercice Mesurer une masse volumique
On accroche un objet métallique à un dynamomètre. Il indique $5{,}40$ N dans l’air et $3{,}40$ N quand l’objet est entièrement plongé dans l’eau.
1. Expliquer la différence.
2. Calculer la valeur de la poussée d’Archimède exercée par l’eau (on néglige celle de l’air).
3. En déduire le volume de l’objet.
4. Calculer sa masse volumique et identifier le métal : aluminium ($2\,700$ kg·m⁻³), zinc ($7\,100$ kg·m⁻³) ou cuivre ($8\,960$ kg·m⁻³).

::: corrige
1. Dans l’eau, la poussée d’Archimède, vers le haut, compense une partie du poids.
2. $5{,}40 - 3{,}40 = 2{,}00$ N.
3. $V = \dfrac{\Pi}{\rho_{\text{eau}}\,g} = \dfrac{2{,}00}{1{,}00 \times 10^3 \times 9{,}81} \approx 2{,}04 \times 10^{-4}$ m³.
4. $m = \dfrac{5{,}40}{9{,}81} \approx 0{,}550$ kg ; $\rho = \dfrac{0{,}550}{2{,}04 \times 10^{-4}} \approx 2{,}70 \times 10^3$ kg·m⁻³ : c’est l’aluminium.
:::

#### Exercice Un ballon dans l’air
Un ballon-sonde gonflé à l’hélium a un volume de $4{,}0$ m³. La masse totale du ballon (enveloppe, gaz et nacelle) est $3{,}2$ kg.
1. Calculer la poussée d’Archimède exercée par l’air.
2. Calculer le poids total. Le ballon s’élève-t-il ?
3. Calculer l’accélération du ballon juste après le lâcher, en négligeant les frottements.
4. En altitude, la masse volumique de l’air diminue. Quelle est la conséquence sur la poussée, à volume constant ?

::: corrige
1. $\Pi = 1{,}20 \times 4{,}0 \times 9{,}81 \approx 47$ N.
2. $P = 3{,}2 \times 9{,}81 \approx 31$ N : oui, $\Pi > P$.
3. $\Pi - P = m a$, donc $a = \dfrac{47{,}1 - 31{,}4}{3{,}2} \approx 4{,}9$ m·s⁻².
4. La poussée diminue.
:::

#### Exercice La circulation sanguine
Le cœur envoie le sang dans l’aorte avec un débit de $5{,}0$ L·min⁻¹. La section de l’aorte est $3{,}0$ cm². Le sang se répartit ensuite dans un très grand nombre de capillaires, dont la section totale est $2{,}5 \times 10^3$ cm².
1. Convertir le débit en m³·s⁻¹.
2. Calculer la vitesse moyenne du sang dans l’aorte.
3. Calculer la vitesse moyenne dans les capillaires.
4. Quel est l’intérêt d’une vitesse aussi faible dans les capillaires ?

::: corrige
1. $\dfrac{5{,}0 \times 10^{-3}}{60} \approx 8{,}3 \times 10^{-5}$ m³·s⁻¹.
2. $v = \dfrac{8{,}33 \times 10^{-5}}{3{,}0 \times 10^{-4}} \approx 0{,}28$ m·s⁻¹.
3. $v' = \dfrac{8{,}33 \times 10^{-5}}{0{,}25} \approx 3{,}3 \times 10^{-4}$ m·s⁻¹.
4. Les échanges (dioxygène, nutriments) entre le sang et les organes ont le temps de se faire.
:::

### Niveau 4 · Problèmes

#### Exercice Mesurer un débit avec un tube de Venturi
De l’eau circule dans une conduite horizontale de sections $S_1 = 8{,}0 \times 10^{-4}$ m² et $S_2 = 2{,}0 \times 10^{-4}$ m². La différence de hauteur d’eau entre les deux tubes verticaux est $\Delta h = 12$ cm.

<figure class="fig"><svg viewBox="0 0 360 188" width="360" height="188" font-family="Inter"><path d="M20 100.0H140L190 118.0H340V142.0H190L140 160.0H20Z" fill="#CFE4FF"/><path d="M20 100.0H140L190 118.0H340M20 160.0H140L190 142.0H340" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><rect x="83" y="20.0" width="14" height="82" fill="#CFE4FF"/><line x1="83.0" y1="100.0" x2="83.0" y2="14.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="97.0" y1="100.0" x2="97.0" y2="14.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="83.0" y1="20.0" x2="97.0" y2="20.0" stroke="#2F5BFF" stroke-width="2"/><rect x="258" y="73.0" width="14" height="47" fill="#CFE4FF"/><line x1="258.0" y1="118.0" x2="258.0" y2="14.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="272.0" y1="118.0" x2="272.0" y2="14.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="258.0" y1="73.0" x2="272.0" y2="73.0" stroke="#2F5BFF" stroke-width="2"/><line x1="46.0" y1="100.0" x2="46.0" y2="160.0" stroke="#FF5A4E" stroke-width="1.8" stroke-dasharray="4 3"/><text x="46.0" y="178.0" fill="#FF5A4E" font-size="13.5" text-anchor="middle" font-weight="700">S<tspan dy="4" font-size="74%">1</tspan><tspan dy="-4">​</tspan></text><line x1="312.0" y1="118.0" x2="312.0" y2="142.0" stroke="#FF5A4E" stroke-width="1.8" stroke-dasharray="4 3"/><text x="312.0" y="160.0" fill="#FF5A4E" font-size="13.5" text-anchor="middle" font-weight="700">S<tspan dy="4" font-size="74%">2</tspan><tspan dy="-4">​</tspan></text><line x1="56.0" y1="130.0" x2="87.0" y2="130.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="90.0,130.0 80.9,125.9 80.9,134.1" fill="#2F5BFF"/><text x="94.0" y="135.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">1</tspan></text><path d="M93.0 122.0H105.0M101.5 119.0L105.0 122.0L101.5 125.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="206.0" y1="130.0" x2="265.0" y2="130.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="268.0,130.0 258.9,125.9 258.9,134.1" fill="#2F5BFF"/><text x="272.0" y="135.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">2</tspan></text><path d="M271.0 122.0H283.0M279.5 119.0L283.0 122.0L279.5 125.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


1. Exprimer $v_2$ en fonction de $v_1$.
2. L’eau étant immobile dans les tubes, montrer que $P_1 - P_2 = \rho g\,\Delta h$. (Les pressions $P_1$ et $P_2$ sont prises sur l’axe de la conduite.)
3. Avec la relation de Bernoulli, montrer que $\Delta h = \dfrac{15\,v_1^2}{2g}$.
4. Calculer $v_1$, puis le débit volumique en L·min⁻¹.

::: corrige
1. $v_2 = \dfrac{S_1}{S_2}\,v_1 = 4\,v_1$.
2. Dans chaque tube, la pression sur l’axe est $P_{\text{atm}} + \rho g h$, où $h$ est la hauteur d’eau au-dessus de l’axe. La différence des deux pressions est $\rho g\,\Delta h$.
3. $P_1 - P_2 = \dfrac{1}{2}\rho(v_2^2 - v_1^2) = \dfrac{1}{2}\rho \times 15\,v_1^2$. On égale à $\rho g\,\Delta h$.
4. $v_1 = \sqrt{\dfrac{2 \times 9{,}81 \times 0{,}12}{15}} \approx 0{,}40$ m·s⁻¹ ; $D_V = 8{,}0 \times 10^{-4} \times 0{,}396 \approx 3{,}2 \times 10^{-4}$ m³·s⁻¹, soit environ $19$ L·min⁻¹.
:::

#### Exercice Le château d’eau
La surface de l’eau d’un château d’eau est à $35$ m au-dessus du sol. Un robinet est ouvert au deuxième étage d’un immeuble, à $6{,}0$ m du sol. On néglige les frottements. La section du robinet est $1{,}0$ cm².
1. Appliquer la relation de Bernoulli entre la surface de l’eau et la sortie du robinet.
2. Calculer la vitesse de l’eau à la sortie.
3. Calculer le débit en L·s⁻¹.
4. On ferme le robinet : l’eau est immobile. Calculer la pression de l’eau dans le robinet.
5. En réalité, le débit est plus petit. Pourquoi ?

::: corrige
1. $P_{\text{atm}} + \rho g z_A = P_{\text{atm}} + \dfrac{1}{2}\rho v^2 + \rho g z_B$, donc $v = \sqrt{2g(z_A - z_B)}$.
2. $v = \sqrt{2 \times 9{,}81 \times 29} \approx 24$ m·s⁻¹.
3. $D_V = 1{,}0 \times 10^{-4} \times 23{,}9 \approx 2{,}4 \times 10^{-3}$ m³·s⁻¹, soit $2{,}4$ L·s⁻¹.
4. $P = P_{\text{atm}} + \rho g(z_A - z_B) = 1{,}01 \times 10^5 + 1{,}00 \times 10^3 \times 9{,}81 \times 29 \approx 3{,}9 \times 10^5$ Pa.
5. Les frottements dans les conduites ne sont pas négligeables.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Une montgolfière a un volume de $2\,200$ m³. L’air extérieur a une masse volumique de $1{,}20$ kg·m⁻³, l’air chaud de $0{,}95$ kg·m⁻³. La masse de l’enveloppe, de la nacelle et des passagers est $4{,}8 \times 10^2$ kg.
1. Expliquer l’origine de la poussée d’Archimède.
2. Donner son expression vectorielle, puis calculer sa valeur.
3. Calculer la masse de l’air chaud, puis le poids total de la montgolfière.
4. La montgolfière peut-elle décoller ?
5. Calculer son accélération au décollage.
6. Que se passe-t-il si l’air dans l’enveloppe se refroidit ?

::: corrige
1. La pression de l’air est un peu plus grande en bas qu’en haut de la montgolfière : la somme des forces pressantes est dirigée vers le haut.
2. $\vec{\Pi} = -\rho_{\text{air}} V\,\vec{g}$ ; $\Pi = 1{,}20 \times 2\,200 \times 9{,}81 \approx 2{,}59 \times 10^4$ N.
3. $m_{\text{air chaud}} = 0{,}95 \times 2\,200 = 2{,}09 \times 10^3$ kg ; masse totale $2{,}57 \times 10^3$ kg ; $P = 2{,}57 \times 10^3 \times 9{,}81 \approx 2{,}52 \times 10^4$ N.
4. Oui, car $\Pi > P$.
5. $a = \dfrac{\Pi - P}{m} = \dfrac{(1{,}20 \times 2\,200 - 2\,570) \times 9{,}81}{2\,570} \approx 0{,}27$ m·s⁻².
6. Sa masse volumique augmente, le poids total aussi : la montgolfière redescend.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Un pulvérisateur utilise l’effet Venturi : l’air passe dans un conduit horizontal qui se rétrécit. Dans la partie large, $S_1 = 4{,}0$ cm², $v_1 = 10$ m·s⁻¹ et $P_1 = P_{\text{atm}} = 1{,}010 \times 10^5$ Pa. Dans la partie étroite, $S_2 = 0{,}80$ cm². Un tube vertical relie la partie étroite à un flacon de liquide, ouvert à l’air libre. On suppose l’air incompressible.
1. Calculer le débit volumique de l’air.
2. Calculer $v_2$.
3. Calculer la différence de pression $P_1 - P_2$.
4. Expliquer pourquoi le liquide monte dans le tube.
5. Le liquide a la masse volumique de l’eau. Calculer la hauteur maximale à laquelle il peut monter.

::: corrige
1. $D_V = 4{,}0 \times 10^{-4} \times 10 = 4{,}0 \times 10^{-3}$ m³·s⁻¹.
2. $v_2 = \dfrac{4{,}0 \times 10^{-3}}{0{,}80 \times 10^{-4}} = 50$ m·s⁻¹.
3. $P_1 - P_2 = \dfrac{1}{2} \times 1{,}20 \times (50^2 - 10^2) = 1{,}44 \times 10^3$ Pa.
4. La pression est $P_{\text{atm}}$ à la surface du liquide dans le flacon et plus faible en haut du tube : le liquide est poussé vers le haut.
5. $\rho g h = P_{\text{atm}} - P_2$, donc $h = \dfrac{1{,}44 \times 10^3}{1{,}00 \times 10^3 \times 9{,}81} \approx 0{,}15$ m.
:::

#### Exercice Défi : la masse volumique d’un liquide {Approfondissement}
Un cylindre de bois de hauteur $H = 10{,}0$ cm flotte verticalement. Dans l’eau, il s’enfonce de $h_1 = 7{,}0$ cm. Dans un autre liquide, il s’enfonce de $h_2 = 8{,}75$ cm.
1. Montrer que la masse volumique du bois est $\rho_{\text{bois}} = \rho_{\text{eau}} \times \dfrac{h_1}{H}$. La calculer.
2. Montrer que $\rho_{\text{liquide}} \times h_2 = \rho_{\text{eau}} \times h_1$.
3. Calculer la masse volumique du liquide.
4. Expliquer comment graduer ce cylindre pour en faire un appareil de mesure de masses volumiques.

::: corrige
1. À l’équilibre : $\rho_{\text{bois}}\,S H g = \rho_{\text{eau}}\,S h_1 g$. Donc $\rho_{\text{bois}} = 1{,}00 \times 10^3 \times \dfrac{7{,}0}{10{,}0} = 7{,}0 \times 10^2$ kg·m⁻³.
2. Dans les deux cas, la poussée compense le même poids : $\rho_{\text{liquide}}\,S h_2 g = \rho_{\text{eau}}\,S h_1 g$.
3. $\rho_{\text{liquide}} = 1{,}00 \times 10^3 \times \dfrac{7{,}0}{8{,}75} = 8{,}0 \times 10^2$ kg·m⁻³.
4. À chaque hauteur immergée $h$ correspond une masse volumique $\rho = \rho_{\text{eau}} \times \dfrac{h_1}{h}$ : on l’inscrit sur le cylindre. C’est le principe du densimètre.
:::
