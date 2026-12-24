---
titre: Interactions fondamentales et champs
niveau: 1re spé
matiere: physique-chimie
numero: 13
objectifs: Interpréter une électrisation | Utiliser la loi de Coulomb | Comparer deux interactions | Exprimer et représenter un champ
---

## Le cours

### 1. La charge électrique

::: rappel
La charge électrique $q$ s’exprime en **coulomb** (C). La charge élémentaire est $e = 1{,}60 \times 10^{-19}$ C : un proton porte $+e$, un électron $-e$.
:::

::: def L’électrisation
Électriser un corps, c’est lui faire gagner ou perdre des **électrons**.

- **Par frottement** : des électrons passent d’un corps à l’autre. Les deux corps prennent des charges opposées.
- **Par contact** : un corps chargé transmet une partie de sa charge.
- **Par influence** : un corps chargé, approché **sans contact**, déplace des charges à l’intérieur d’un corps neutre. Le côté proche porte une charge de signe contraire : le corps est attiré.
:::

<figure class="fig"><svg viewBox="0 0 330 122" width="330" height="122" font-family="Inter"><rect x="14.0" y="44.0" width="96.0" height="22.0" fill="#D9E3FF" stroke="#0A0F1F" stroke-width="1.7"/><text x="26.0" y="60.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="44.0" y="60.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="62.0" y="60.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="80.0" y="60.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="98.0" y="60.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="62.0" y="92.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">règle chargée −</text><circle cx="205.0" cy="55.0" r="38.0" fill="#F4F6FB" stroke="#0A0F1F" stroke-width="1.7"/><text x="180.0" y="41.0" fill="#FF5A4E" font-size="15" text-anchor="middle" font-weight="700">+</text><text x="180.0" y="55.0" fill="#FF5A4E" font-size="15" text-anchor="middle" font-weight="700">+</text><text x="180.0" y="69.0" fill="#FF5A4E" font-size="15" text-anchor="middle" font-weight="700">+</text><text x="230.0" y="41.0" fill="#2F5BFF" font-size="15" text-anchor="middle" font-weight="700">−</text><text x="230.0" y="55.0" fill="#2F5BFF" font-size="15" text-anchor="middle" font-weight="700">−</text><text x="230.0" y="69.0" fill="#2F5BFF" font-size="15" text-anchor="middle" font-weight="700">−</text><text x="205.0" y="112.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">boule métallique neutre</text></svg><figcaption>Influence : les électrons de la boule s’éloignent de la règle. La boule est attirée.</figcaption></figure>


### 2. La loi de Coulomb

::: formule Loi de Coulomb
Deux corps ponctuels A et B, de charges $q_{A}$ et $q_{B}$, séparés d’une distance $d$, exercent l’un sur l’autre des forces de même valeur :

$$F = k \times \dfrac{|q_{A} \times q_{B}|}{d^{2}}$$

$F$ en N, $q_{A}$ et $q_{B}$ en C, $d$ en m, $k = 9{,}0 \times 10^{9}$ N·m²·C⁻².
:::

::: prop
Des charges de **même signe se repoussent**. Des charges de **signes contraires s’attirent**. La force est portée par la droite (AB).
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 330 104" width="311" height="98" font-family="Inter"><circle cx="90.0" cy="50.0" r="14.0" fill="#FF5A4E" stroke="#0A0F1F" stroke-width="1.7"/><text x="90.0" y="55.5" fill="#fff" font-size="17" text-anchor="middle" font-weight="700">+</text><text x="90.0" y="28.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">A</text><line x1="104.0" y1="50.0" x2="153.0" y2="50.0" stroke="#0E8F70" stroke-width="2.6"/><polygon points="156.0,50.0 147.8,46.3 147.8,53.7" fill="#0E8F70"/><text x="116.0" y="38.0" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">F<tspan dy="4" font-size="74%">B/A</tspan></text><path d="M115.0 25.0H127.0M123.5 22.0L127.0 25.0L123.5 28.0" fill="none" stroke="#0E8F70" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="240.0" cy="50.0" r="14.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.7"/><text x="240.0" y="55.5" fill="#fff" font-size="17" text-anchor="middle" font-weight="700">−</text><text x="240.0" y="28.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">B</text><line x1="226.0" y1="50.0" x2="177.0" y2="50.0" stroke="#0E8F70" stroke-width="2.6"/><polygon points="174.0,50.0 182.2,53.7 182.2,46.3" fill="#0E8F70"/><text x="186.0" y="38.0" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">F<tspan dy="4" font-size="74%">A/B</tspan></text><path d="M185.0 25.0H197.0M193.5 22.0L197.0 25.0L193.5 28.0" fill="none" stroke="#0E8F70" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><line x1="130.0" y1="90.0" x2="95.0" y2="90.0" stroke="#C9CFDF" stroke-width="1.4"/><polygon points="92.0,90.0 98.4,92.9 98.4,87.1" fill="#C9CFDF"/><line x1="200.0" y1="90.0" x2="235.0" y2="90.0" stroke="#C9CFDF" stroke-width="1.4"/><polygon points="238.0,90.0 231.6,87.1 231.6,92.9" fill="#C9CFDF"/><line x1="130.0" y1="90.0" x2="200.0" y2="90.0" stroke="#C9CFDF" stroke-width="1.4"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="165.0" y="94.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">d</text></svg></figure><figure class="fig"><svg viewBox="0 0 290 104" width="273" height="98" font-family="Inter"><circle cx="90.0" cy="50.0" r="14.0" fill="#FF5A4E" stroke="#0A0F1F" stroke-width="1.7"/><text x="90.0" y="55.5" fill="#fff" font-size="17" text-anchor="middle" font-weight="700">+</text><text x="90.0" y="28.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">A</text><line x1="76.0" y1="50.0" x2="27.0" y2="50.0" stroke="#0E8F70" stroke-width="2.6"/><polygon points="24.0,50.0 32.2,53.7 32.2,46.3" fill="#0E8F70"/><text x="36.0" y="38.0" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">F<tspan dy="4" font-size="74%">B/A</tspan></text><path d="M35.0 25.0H47.0M43.5 22.0L47.0 25.0L43.5 28.0" fill="none" stroke="#0E8F70" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="200.0" cy="50.0" r="14.0" fill="#FF5A4E" stroke="#0A0F1F" stroke-width="1.7"/><text x="200.0" y="55.5" fill="#fff" font-size="17" text-anchor="middle" font-weight="700">+</text><text x="200.0" y="28.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">B</text><line x1="214.0" y1="50.0" x2="263.0" y2="50.0" stroke="#0E8F70" stroke-width="2.6"/><polygon points="266.0,50.0 257.8,46.3 257.8,53.7" fill="#0E8F70"/><text x="226.0" y="38.0" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">F<tspan dy="4" font-size="74%">A/B</tspan></text><path d="M225.0 25.0H237.0M233.5 22.0L237.0 25.0L233.5 28.0" fill="none" stroke="#0E8F70" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><line x1="130.0" y1="90.0" x2="95.0" y2="90.0" stroke="#C9CFDF" stroke-width="1.4"/><polygon points="92.0,90.0 98.4,92.9 98.4,87.1" fill="#C9CFDF"/><line x1="160.0" y1="90.0" x2="195.0" y2="90.0" stroke="#C9CFDF" stroke-width="1.4"/><polygon points="198.0,90.0 191.6,87.1 191.6,92.9" fill="#C9CFDF"/><line x1="130.0" y1="90.0" x2="160.0" y2="90.0" stroke="#C9CFDF" stroke-width="1.4"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="145.0" y="94.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">d</text></svg></figure></div>


::: formule Expression vectorielle
Avec $\vec{u}$, vecteur unitaire dirigé de A vers B :

$$\vec{F}_{\text{A/B}} = k \times \dfrac{q_{A} \times q_{B}}{d^{2}}\,\vec{u}$$
:::

### 3. Analogie avec la gravitation

::: formule Loi de la gravitation universelle
$$F = G \times \dfrac{m_{A} \times m_{B}}{d^{2}} \qquad \vec{F}_{\text{A/B}} = -G \times \dfrac{m_{A} \times m_{B}}{d^{2}}\,\vec{u}$$

$G = 6{,}67 \times 10^{-11}$ N·m²·kg⁻².
:::

| | Gravitation | Électrostatique |
|---|---|---|
| **Grandeur en jeu** | la masse | la charge |
| **Effet de la distance** | en $\dfrac{1}{d^{2}}$ | en $\dfrac{1}{d^{2}}$ |
| **Portée** | infinie | infinie |
| **Sens** | toujours attractive | attractive ou répulsive |

### 4. La notion de champ

::: def
Un corps modifie les propriétés de l’espace autour de lui : il crée un **champ**. Un champ vectoriel est représenté en chaque point par un vecteur.
:::

::: formule Champ de gravitation
Un corps de masse $M$ crée, à la distance $d$, un champ de gravitation $\vec{\mathcal{G}}$. Un corps de masse $m$ placé en ce point subit la force :

$$\vec{F} = m \times \vec{\mathcal{G}} \qquad \vec{\mathcal{G}} = -G \times \dfrac{M}{d^{2}}\,\vec{u}$$

$\mathcal{G}$ en N·kg⁻¹. Près du sol terrestre, $\mathcal{G} \approx g = 9{,}81$ N·kg⁻¹.
:::

::: formule Champ électrostatique
Une charge $Q$ crée, à la distance $d$, un champ électrostatique $\vec{E}$. Une charge $q$ placée en ce point subit la force :

$$\vec{F} = q \times \vec{E} \qquad \vec{E} = k \times \dfrac{Q}{d^{2}}\,\vec{u}$$

$E$ en N·C⁻¹ (ou en V·m⁻¹).
:::

::: attention
Si $q > 0$, $\vec{F}$ et $\vec{E}$ ont le même sens. Si $q < 0$, ils sont de sens **opposés**.
:::

### 5. Les lignes de champ

::: def
Une **ligne de champ** est une courbe qui est **tangente** au vecteur champ en chacun de ses points. Elle est orientée dans le sens du champ. Là où les lignes sont serrées, le champ est plus intense.

Un champ est **uniforme** si le vecteur champ est le même en tout point : les lignes de champ sont alors **parallèles** et régulièrement espacées.
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 220 220" width="186" height="186" font-family="Inter"><line x1="127.0" y1="110.0" x2="206.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="150.0" y1="110.0" x2="173.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="176.0,110.0 168.7,106.7 168.7,113.3" fill="#0A0F1F"/><line x1="124.7" y1="118.5" x2="193.1" y2="158.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="144.6" y1="130.0" x2="164.6" y2="141.5" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="167.2,143.0 162.5,136.5 159.2,142.2" fill="#0A0F1F"/><line x1="118.5" y1="124.7" x2="158.0" y2="193.1" stroke="#0A0F1F" stroke-width="1.7"/><line x1="130.0" y1="144.6" x2="141.5" y2="164.6" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="143.0,167.2 142.2,159.2 136.5,162.5" fill="#0A0F1F"/><line x1="110.0" y1="127.0" x2="110.0" y2="206.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="110.0" y1="150.0" x2="110.0" y2="173.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="110.0,176.0 113.3,168.7 106.7,168.7" fill="#0A0F1F"/><line x1="101.5" y1="124.7" x2="62.0" y2="193.1" stroke="#0A0F1F" stroke-width="1.7"/><line x1="90.0" y1="144.6" x2="78.5" y2="164.6" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="77.0,167.2 83.5,162.5 77.8,159.2" fill="#0A0F1F"/><line x1="95.3" y1="118.5" x2="26.9" y2="158.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="75.4" y1="130.0" x2="55.4" y2="141.5" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="52.8,143.0 60.8,142.2 57.5,136.5" fill="#0A0F1F"/><line x1="93.0" y1="110.0" x2="14.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="70.0" y1="110.0" x2="47.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="44.0,110.0 51.3,113.3 51.3,106.7" fill="#0A0F1F"/><line x1="95.3" y1="101.5" x2="26.9" y2="62.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="75.4" y1="90.0" x2="55.4" y2="78.5" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="52.8,77.0 57.5,83.5 60.8,77.8" fill="#0A0F1F"/><line x1="101.5" y1="95.3" x2="62.0" y2="26.9" stroke="#0A0F1F" stroke-width="1.7"/><line x1="90.0" y1="75.4" x2="78.5" y2="55.4" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="77.0,52.8 77.8,60.8 83.5,57.5" fill="#0A0F1F"/><line x1="110.0" y1="93.0" x2="110.0" y2="14.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="110.0" y1="70.0" x2="110.0" y2="47.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="110.0,44.0 106.7,51.3 113.3,51.3" fill="#0A0F1F"/><line x1="118.5" y1="95.3" x2="158.0" y2="26.9" stroke="#0A0F1F" stroke-width="1.7"/><line x1="130.0" y1="75.4" x2="141.5" y2="55.4" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="143.0,52.8 136.5,57.5 142.2,60.8" fill="#0A0F1F"/><line x1="124.7" y1="101.5" x2="193.1" y2="62.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="144.6" y1="90.0" x2="164.6" y2="78.5" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="167.2,77.0 159.2,77.8 162.5,83.5" fill="#0A0F1F"/><circle cx="110.0" cy="110.0" r="17.0" fill="#FF5A4E" stroke="#0A0F1F" stroke-width="1.7"/><text x="110.0" y="116.0" fill="#fff" font-size="18" text-anchor="middle" font-weight="700">+</text></svg></figure><figure class="fig"><svg viewBox="0 0 220 220" width="186" height="186" font-family="Inter"><line x1="127.0" y1="110.0" x2="206.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="190.0" y1="110.0" x2="164.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="161.0,110.0 168.3,113.3 168.3,106.7" fill="#0A0F1F"/><line x1="124.7" y1="118.5" x2="193.1" y2="158.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="179.3" y1="150.0" x2="156.8" y2="137.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="154.2,135.5 158.9,142.0 162.1,136.3" fill="#0A0F1F"/><line x1="118.5" y1="124.7" x2="158.0" y2="193.1" stroke="#0A0F1F" stroke-width="1.7"/><line x1="150.0" y1="179.3" x2="137.0" y2="156.8" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="135.5,154.2 136.3,162.1 142.0,158.9" fill="#0A0F1F"/><line x1="110.0" y1="127.0" x2="110.0" y2="206.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="110.0" y1="190.0" x2="110.0" y2="164.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="110.0,161.0 106.7,168.3 113.3,168.3" fill="#0A0F1F"/><line x1="101.5" y1="124.7" x2="62.0" y2="193.1" stroke="#0A0F1F" stroke-width="1.7"/><line x1="70.0" y1="179.3" x2="83.0" y2="156.8" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="84.5,154.2 78.0,158.9 83.7,162.1" fill="#0A0F1F"/><line x1="95.3" y1="118.5" x2="26.9" y2="158.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="40.7" y1="150.0" x2="63.2" y2="137.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="65.8,135.5 57.9,136.3 61.1,142.0" fill="#0A0F1F"/><line x1="93.0" y1="110.0" x2="14.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="30.0" y1="110.0" x2="56.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="59.0,110.0 51.7,106.7 51.7,113.3" fill="#0A0F1F"/><line x1="95.3" y1="101.5" x2="26.9" y2="62.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="40.7" y1="70.0" x2="63.2" y2="83.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="65.8,84.5 61.1,78.0 57.9,83.7" fill="#0A0F1F"/><line x1="101.5" y1="95.3" x2="62.0" y2="26.9" stroke="#0A0F1F" stroke-width="1.7"/><line x1="70.0" y1="40.7" x2="83.0" y2="63.2" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="84.5,65.8 83.7,57.9 78.0,61.1" fill="#0A0F1F"/><line x1="110.0" y1="93.0" x2="110.0" y2="14.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="110.0" y1="30.0" x2="110.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="110.0,59.0 113.3,51.7 106.7,51.7" fill="#0A0F1F"/><line x1="118.5" y1="95.3" x2="158.0" y2="26.9" stroke="#0A0F1F" stroke-width="1.7"/><line x1="150.0" y1="40.7" x2="137.0" y2="63.2" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="135.5,65.8 142.0,61.1 136.3,57.9" fill="#0A0F1F"/><line x1="124.7" y1="101.5" x2="193.1" y2="62.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="179.3" y1="70.0" x2="156.8" y2="83.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="154.2,84.5 162.1,83.7 158.9,78.0" fill="#0A0F1F"/><circle cx="110.0" cy="110.0" r="17.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.7"/><text x="110.0" y="116.0" fill="#fff" font-size="18" text-anchor="middle" font-weight="700">−</text></svg></figure><figure class="fig"><svg viewBox="0 0 220 220" width="186" height="186" font-family="Inter"><line x1="140.0" y1="110.0" x2="206.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="190.0" y1="110.0" x2="177.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="174.0,110.0 181.3,113.3 181.3,106.7" fill="#0A0F1F"/><line x1="136.0" y1="125.0" x2="193.1" y2="158.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="179.3" y1="150.0" x2="168.0" y2="143.5" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="165.4,142.0 170.1,148.5 173.4,142.8" fill="#0A0F1F"/><line x1="125.0" y1="136.0" x2="158.0" y2="193.1" stroke="#0A0F1F" stroke-width="1.7"/><line x1="150.0" y1="179.3" x2="143.5" y2="168.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="142.0,165.4 142.8,173.4 148.5,170.1" fill="#0A0F1F"/><line x1="110.0" y1="140.0" x2="110.0" y2="206.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="110.0" y1="190.0" x2="110.0" y2="177.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="110.0,174.0 106.7,181.3 113.3,181.3" fill="#0A0F1F"/><line x1="95.0" y1="136.0" x2="62.0" y2="193.1" stroke="#0A0F1F" stroke-width="1.7"/><line x1="70.0" y1="179.3" x2="76.5" y2="168.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="78.0,165.4 71.5,170.1 77.2,173.4" fill="#0A0F1F"/><line x1="84.0" y1="125.0" x2="26.9" y2="158.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="40.7" y1="150.0" x2="52.0" y2="143.5" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="54.6,142.0 46.6,142.8 49.9,148.5" fill="#0A0F1F"/><line x1="80.0" y1="110.0" x2="14.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="30.0" y1="110.0" x2="43.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="46.0,110.0 38.7,106.7 38.7,113.3" fill="#0A0F1F"/><line x1="84.0" y1="95.0" x2="26.9" y2="62.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="40.7" y1="70.0" x2="52.0" y2="76.5" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="54.6,78.0 49.9,71.5 46.6,77.2" fill="#0A0F1F"/><line x1="95.0" y1="84.0" x2="62.0" y2="26.9" stroke="#0A0F1F" stroke-width="1.7"/><line x1="70.0" y1="40.7" x2="76.5" y2="52.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="78.0,54.6 77.2,46.6 71.5,49.9" fill="#0A0F1F"/><line x1="110.0" y1="80.0" x2="110.0" y2="14.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="110.0" y1="30.0" x2="110.0" y2="43.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="110.0,46.0 113.3,38.7 106.7,38.7" fill="#0A0F1F"/><line x1="125.0" y1="84.0" x2="158.0" y2="26.9" stroke="#0A0F1F" stroke-width="1.7"/><line x1="150.0" y1="40.7" x2="143.5" y2="52.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="142.0,54.6 148.5,49.9 142.8,46.6" fill="#0A0F1F"/><line x1="136.0" y1="95.0" x2="193.1" y2="62.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="179.3" y1="70.0" x2="168.0" y2="76.5" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="165.4,78.0 173.4,77.2 170.1,71.5" fill="#0A0F1F"/><circle cx="110.0" cy="110.0" r="30.0" fill="#8FC7F2" stroke="#0A0F1F" stroke-width="1.7"/><text x="110.0" y="116.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">Terre</text></svg></figure></div>


<figure class="fig"><svg viewBox="0 0 260 176" width="260" height="176" font-family="Inter"><rect x="20.0" y="16.0" width="10.0" height="150.0" fill="#FFD9D2" stroke="#0A0F1F" stroke-width="1.7"/><rect x="230.0" y="16.0" width="10.0" height="150.0" fill="#D9E3FF" stroke="#0A0F1F" stroke-width="1.7"/><text x="25.0" y="32.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">+</text><text x="25.0" y="58.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">+</text><text x="25.0" y="84.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">+</text><text x="25.0" y="110.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">+</text><text x="25.0" y="136.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">+</text><text x="25.0" y="162.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">+</text><text x="235.0" y="32.0" fill="#2F5BFF" font-size="14" text-anchor="middle" font-weight="700">−</text><text x="235.0" y="58.0" fill="#2F5BFF" font-size="14" text-anchor="middle" font-weight="700">−</text><text x="235.0" y="84.0" fill="#2F5BFF" font-size="14" text-anchor="middle" font-weight="700">−</text><text x="235.0" y="110.0" fill="#2F5BFF" font-size="14" text-anchor="middle" font-weight="700">−</text><text x="235.0" y="136.0" fill="#2F5BFF" font-size="14" text-anchor="middle" font-weight="700">−</text><text x="235.0" y="162.0" fill="#2F5BFF" font-size="14" text-anchor="middle" font-weight="700">−</text><line x1="40.0" y1="28.0" x2="219.0" y2="28.0" stroke="#0A0F1F" stroke-width="1.8"/><polygon points="222.0,28.0 214.7,24.7 214.7,31.3" fill="#0A0F1F"/><line x1="40.0" y1="54.0" x2="219.0" y2="54.0" stroke="#0A0F1F" stroke-width="1.8"/><polygon points="222.0,54.0 214.7,50.7 214.7,57.3" fill="#0A0F1F"/><line x1="40.0" y1="80.0" x2="219.0" y2="80.0" stroke="#0A0F1F" stroke-width="1.8"/><polygon points="222.0,80.0 214.7,76.7 214.7,83.3" fill="#0A0F1F"/><line x1="40.0" y1="106.0" x2="219.0" y2="106.0" stroke="#0A0F1F" stroke-width="1.8"/><polygon points="222.0,106.0 214.7,102.7 214.7,109.3" fill="#0A0F1F"/><line x1="40.0" y1="132.0" x2="219.0" y2="132.0" stroke="#0A0F1F" stroke-width="1.8"/><polygon points="222.0,132.0 214.7,128.7 214.7,135.3" fill="#0A0F1F"/><line x1="40.0" y1="158.0" x2="219.0" y2="158.0" stroke="#0A0F1F" stroke-width="1.8"/><polygon points="222.0,158.0 214.7,154.7 214.7,161.3" fill="#0A0F1F"/><text x="130.0" y="184.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700"></text></svg><figcaption>Entre deux plaques chargées, le champ est uniforme et dirigé de la plaque + vers la plaque −.</figcaption></figure>


## Exercices

*$k = 9{,}0 \times 10^{9}$ N·m²·C⁻² ; $G = 6{,}67 \times 10^{-11}$ N·m²·kg⁻² ; $e = 1{,}60 \times 10^{-19}$ C ; $g = 9{,}81$ N·kg⁻¹.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Deux charges de signes contraires exercent l’une sur l’autre des forces … (attractives ou répulsives).
2. Lors d’une électrisation par frottement, ce sont des … qui passent d’un corps à l’autre.
3. Si on double la distance entre deux charges, la force est divisée par …
4. Une ligne de champ est … au vecteur champ en chacun de ses points.

::: corrige
1. attractives
2. électrons
3. $4$
4. tangente
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. L’interaction gravitationnelle peut être répulsive.
2. Un corps neutre ne contient aucune charge.
3. Une charge négative subit une force de sens opposé au champ électrostatique.
4. Le champ électrostatique s’exprime en N·C⁻¹.

::: corrige
1. **Faux.** Elle est toujours **attractive**.
2. **Faux.** Il contient autant de charges **positives** que de charges **négatives**.
3. **Vrai.**
4. **Vrai.**
:::

#### Exercice Interpréter une électrisation {Échauffement}
On frotte une règle en plastique avec un chiffon de laine. La règle se charge négativement.
1. Quelles particules sont passées d’un objet à l’autre ? Dans quel sens ?
2. Quel est le signe de la charge du chiffon ?
3. La règle attire de petits morceaux de papier neutres. Expliquer.
4. La charge de la règle est $-8{,}0 \times 10^{-9}$ C. Combien d’électrons a-t-elle gagnés ?

::: corrige
1. Des électrons sont passés du chiffon à la règle.
2. Positif : il a perdu des électrons.
3. Par influence : les charges se déplacent légèrement dans le papier ; le côté proche de la règle porte une charge positive et est attiré.
4. $\dfrac{8{,}0 \times 10^{-9}}{1{,}60 \times 10^{-19}} = 5{,}0 \times 10^{10}$ électrons.
:::

#### Exercice Appliquer la loi de Coulomb {Échauffement}
Deux petites sphères portent les charges $q_{A} = 2{,}0 \times 10^{-8}$ C et $q_{B} = -3{,}0 \times 10^{-8}$ C. Elles sont distantes de $10$ cm.
1. S’attirent-elles ou se repoussent-elles ?
2. Calculer la valeur de la force exercée par A sur B.
3. Que vaut la force exercée par B sur A ?
4. Faire un schéma et y représenter les deux forces.

::: corrige
1. Elles s’attirent : les charges sont de signes contraires.
2. $F = 9{,}0 \times 10^{9} \times \dfrac{2{,}0 \times 10^{-8} \times 3{,}0 \times 10^{-8}}{0{,}10^{2}} = 5{,}4 \times 10^{-4}$ N.
3. La même valeur, $5{,}4 \times 10^{-4}$ N, dans le sens opposé.
4. Voir le premier schéma de la loi de Coulomb dans le cours : deux flèches de même longueur, dirigées l’une vers l’autre.
:::

### Niveau 2 · Appliquer

#### Exercice Sans refaire tout le calcul {Échauffement}
Deux charges exercent l’une sur l’autre une force de $6{,}0$ mN. Donner la nouvelle valeur dans chaque cas.
1. On double la distance.
2. On double l’une des deux charges.
3. On double les deux charges et la distance.
4. On divise la distance par $3$.

::: corrige
1. Divisée par $2^{2} = 4$ : $1{,}5$ mN.
2. Doublée : $12$ mN.
3. Multipliée par $2 \times 2$, puis divisée par $4$ : $6{,}0$ mN.
4. Multipliée par $3^{2} = 9$ : $54$ mN.
:::

#### Exercice Le champ de gravitation {Échauffement}
La Terre a une masse de $5{,}97 \times 10^{24}$ kg et un rayon de $6{,}37 \times 10^{6}$ m.
1. Calculer la valeur du champ de gravitation à la surface de la Terre.
2. Calculer sa valeur à l’altitude de la Station spatiale internationale, $4{,}00 \times 10^{5}$ m.
3. Une personne de $70$ kg est à bord. Calculer la force de gravitation exercée par la Terre sur elle.
4. Est-il vrai qu’il n’y a « pas de gravité » dans la station ?

::: corrige
1. $\mathcal{G} = 6{,}67 \times 10^{-11} \times \dfrac{5{,}97 \times 10^{24}}{(6{,}37 \times 10^{6})^{2}} \approx 9{,}81$ N·kg⁻¹.
2. $d = 6{,}37 \times 10^{6} + 0{,}400 \times 10^{6} = 6{,}77 \times 10^{6}$ m, donc $\mathcal{G} = 6{,}67 \times 10^{-11} \times \dfrac{5{,}97 \times 10^{24}}{(6{,}77 \times 10^{6})^{2}} \approx 8{,}69$ N·kg⁻¹.
3. $F = 70 \times 8{,}69 \approx 608$ : environ $6{,}1 \times 10^{2}$ N.
4. Non : le champ y vaut encore près de $89$ % de sa valeur au sol. La station et ses occupants « tombent » ensemble autour de la Terre, d’où l’impression de flotter.
:::

#### Exercice Le champ d’une charge
Une petite sphère porte une charge $Q = 5{,}0 \times 10^{-9}$ C.
1. Calculer la valeur du champ électrostatique à $3{,}0$ cm de la sphère.
2. Représenter la sphère et quelques lignes de champ.
3. À $3{,}0$ cm de la sphère, on place une charge $q = -2{,}0 \times 10^{-9}$ C. Calculer la valeur de la force qu’elle subit.
4. Quels sont la direction et le sens de cette force ?

::: corrige
1. $E = 9{,}0 \times 10^{9} \times \dfrac{5{,}0 \times 10^{-9}}{(3{,}0 \times 10^{-2})^{2}} = 5{,}0 \times 10^{4}$ N·C⁻¹.
2. Des demi-droites qui partent de la sphère, orientées vers l’extérieur (voir le cours).
3. $F = 2{,}0 \times 10^{-9} \times 5{,}0 \times 10^{4} = 1{,}0 \times 10^{-4}$ N.
4. La direction est la droite qui passe par les deux charges. La force est dirigée vers la sphère : $q$ est négative, donc $\vec{F}$ et $\vec{E}$ sont de sens opposés.
:::

### Niveau 3 · Lignes de champ

#### Exercice Lire une carte de champ {Échauffement}
Voici trois cartes de lignes de champ.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 220 220" width="175" height="175" font-family="Inter"><line x1="127.0" y1="110.0" x2="206.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="190.0" y1="110.0" x2="164.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="161.0,110.0 168.3,113.3 168.3,106.7" fill="#0A0F1F"/><line x1="124.7" y1="118.5" x2="193.1" y2="158.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="179.3" y1="150.0" x2="156.8" y2="137.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="154.2,135.5 158.9,142.0 162.1,136.3" fill="#0A0F1F"/><line x1="118.5" y1="124.7" x2="158.0" y2="193.1" stroke="#0A0F1F" stroke-width="1.7"/><line x1="150.0" y1="179.3" x2="137.0" y2="156.8" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="135.5,154.2 136.3,162.1 142.0,158.9" fill="#0A0F1F"/><line x1="110.0" y1="127.0" x2="110.0" y2="206.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="110.0" y1="190.0" x2="110.0" y2="164.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="110.0,161.0 106.7,168.3 113.3,168.3" fill="#0A0F1F"/><line x1="101.5" y1="124.7" x2="62.0" y2="193.1" stroke="#0A0F1F" stroke-width="1.7"/><line x1="70.0" y1="179.3" x2="83.0" y2="156.8" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="84.5,154.2 78.0,158.9 83.7,162.1" fill="#0A0F1F"/><line x1="95.3" y1="118.5" x2="26.9" y2="158.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="40.7" y1="150.0" x2="63.2" y2="137.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="65.8,135.5 57.9,136.3 61.1,142.0" fill="#0A0F1F"/><line x1="93.0" y1="110.0" x2="14.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="30.0" y1="110.0" x2="56.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="59.0,110.0 51.7,106.7 51.7,113.3" fill="#0A0F1F"/><line x1="95.3" y1="101.5" x2="26.9" y2="62.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="40.7" y1="70.0" x2="63.2" y2="83.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="65.8,84.5 61.1,78.0 57.9,83.7" fill="#0A0F1F"/><line x1="101.5" y1="95.3" x2="62.0" y2="26.9" stroke="#0A0F1F" stroke-width="1.7"/><line x1="70.0" y1="40.7" x2="83.0" y2="63.2" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="84.5,65.8 83.7,57.9 78.0,61.1" fill="#0A0F1F"/><line x1="110.0" y1="93.0" x2="110.0" y2="14.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="110.0" y1="30.0" x2="110.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="110.0,59.0 113.3,51.7 106.7,51.7" fill="#0A0F1F"/><line x1="118.5" y1="95.3" x2="158.0" y2="26.9" stroke="#0A0F1F" stroke-width="1.7"/><line x1="150.0" y1="40.7" x2="137.0" y2="63.2" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="135.5,65.8 142.0,61.1 136.3,57.9" fill="#0A0F1F"/><line x1="124.7" y1="101.5" x2="193.1" y2="62.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="179.3" y1="70.0" x2="156.8" y2="83.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="154.2,84.5 162.1,83.7 158.9,78.0" fill="#0A0F1F"/><circle cx="110.0" cy="110.0" r="17.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.7"/><text x="110.0" y="116.0" fill="#fff" font-size="18" text-anchor="middle" font-weight="700">A</text></svg></figure><figure class="fig"><svg viewBox="0 0 220 220" width="175" height="175" font-family="Inter"><line x1="127.0" y1="110.0" x2="206.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="150.0" y1="110.0" x2="173.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="176.0,110.0 168.7,106.7 168.7,113.3" fill="#0A0F1F"/><line x1="124.7" y1="118.5" x2="193.1" y2="158.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="144.6" y1="130.0" x2="164.6" y2="141.5" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="167.2,143.0 162.5,136.5 159.2,142.2" fill="#0A0F1F"/><line x1="118.5" y1="124.7" x2="158.0" y2="193.1" stroke="#0A0F1F" stroke-width="1.7"/><line x1="130.0" y1="144.6" x2="141.5" y2="164.6" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="143.0,167.2 142.2,159.2 136.5,162.5" fill="#0A0F1F"/><line x1="110.0" y1="127.0" x2="110.0" y2="206.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="110.0" y1="150.0" x2="110.0" y2="173.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="110.0,176.0 113.3,168.7 106.7,168.7" fill="#0A0F1F"/><line x1="101.5" y1="124.7" x2="62.0" y2="193.1" stroke="#0A0F1F" stroke-width="1.7"/><line x1="90.0" y1="144.6" x2="78.5" y2="164.6" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="77.0,167.2 83.5,162.5 77.8,159.2" fill="#0A0F1F"/><line x1="95.3" y1="118.5" x2="26.9" y2="158.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="75.4" y1="130.0" x2="55.4" y2="141.5" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="52.8,143.0 60.8,142.2 57.5,136.5" fill="#0A0F1F"/><line x1="93.0" y1="110.0" x2="14.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="70.0" y1="110.0" x2="47.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="44.0,110.0 51.3,113.3 51.3,106.7" fill="#0A0F1F"/><line x1="95.3" y1="101.5" x2="26.9" y2="62.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="75.4" y1="90.0" x2="55.4" y2="78.5" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="52.8,77.0 57.5,83.5 60.8,77.8" fill="#0A0F1F"/><line x1="101.5" y1="95.3" x2="62.0" y2="26.9" stroke="#0A0F1F" stroke-width="1.7"/><line x1="90.0" y1="75.4" x2="78.5" y2="55.4" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="77.0,52.8 77.8,60.8 83.5,57.5" fill="#0A0F1F"/><line x1="110.0" y1="93.0" x2="110.0" y2="14.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="110.0" y1="70.0" x2="110.0" y2="47.0" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="110.0,44.0 106.7,51.3 113.3,51.3" fill="#0A0F1F"/><line x1="118.5" y1="95.3" x2="158.0" y2="26.9" stroke="#0A0F1F" stroke-width="1.7"/><line x1="130.0" y1="75.4" x2="141.5" y2="55.4" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="143.0,52.8 136.5,57.5 142.2,60.8" fill="#0A0F1F"/><line x1="124.7" y1="101.5" x2="193.1" y2="62.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="144.6" y1="90.0" x2="164.6" y2="78.5" stroke="#0A0F1F" stroke-width="1.7"/><polygon points="167.2,77.0 159.2,77.8 162.5,83.5" fill="#0A0F1F"/><circle cx="110.0" cy="110.0" r="17.0" fill="#FF5A4E" stroke="#0A0F1F" stroke-width="1.7"/><text x="110.0" y="116.0" fill="#fff" font-size="18" text-anchor="middle" font-weight="700">B</text></svg></figure><figure class="fig"><svg viewBox="0 0 260 192" width="207" height="153" font-family="Inter"><rect x="20.0" y="16.0" width="10.0" height="150.0" fill="#FFD9D2" stroke="#0A0F1F" stroke-width="1.7"/><rect x="230.0" y="16.0" width="10.0" height="150.0" fill="#D9E3FF" stroke="#0A0F1F" stroke-width="1.7"/><text x="25.0" y="32.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">+</text><text x="25.0" y="58.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">+</text><text x="25.0" y="84.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">+</text><text x="25.0" y="110.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">+</text><text x="25.0" y="136.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">+</text><text x="25.0" y="162.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">+</text><text x="235.0" y="32.0" fill="#2F5BFF" font-size="14" text-anchor="middle" font-weight="700">−</text><text x="235.0" y="58.0" fill="#2F5BFF" font-size="14" text-anchor="middle" font-weight="700">−</text><text x="235.0" y="84.0" fill="#2F5BFF" font-size="14" text-anchor="middle" font-weight="700">−</text><text x="235.0" y="110.0" fill="#2F5BFF" font-size="14" text-anchor="middle" font-weight="700">−</text><text x="235.0" y="136.0" fill="#2F5BFF" font-size="14" text-anchor="middle" font-weight="700">−</text><text x="235.0" y="162.0" fill="#2F5BFF" font-size="14" text-anchor="middle" font-weight="700">−</text><line x1="40.0" y1="28.0" x2="219.0" y2="28.0" stroke="#0A0F1F" stroke-width="1.8"/><polygon points="222.0,28.0 214.7,24.7 214.7,31.3" fill="#0A0F1F"/><line x1="40.0" y1="54.0" x2="219.0" y2="54.0" stroke="#0A0F1F" stroke-width="1.8"/><polygon points="222.0,54.0 214.7,50.7 214.7,57.3" fill="#0A0F1F"/><line x1="40.0" y1="80.0" x2="219.0" y2="80.0" stroke="#0A0F1F" stroke-width="1.8"/><polygon points="222.0,80.0 214.7,76.7 214.7,83.3" fill="#0A0F1F"/><line x1="40.0" y1="106.0" x2="219.0" y2="106.0" stroke="#0A0F1F" stroke-width="1.8"/><polygon points="222.0,106.0 214.7,102.7 214.7,109.3" fill="#0A0F1F"/><line x1="40.0" y1="132.0" x2="219.0" y2="132.0" stroke="#0A0F1F" stroke-width="1.8"/><polygon points="222.0,132.0 214.7,128.7 214.7,135.3" fill="#0A0F1F"/><line x1="40.0" y1="158.0" x2="219.0" y2="158.0" stroke="#0A0F1F" stroke-width="1.8"/><polygon points="222.0,158.0 214.7,154.7 214.7,161.3" fill="#0A0F1F"/><text x="130.0" y="184.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">C</text></svg></figure></div>


1. Quelle carte montre un champ uniforme ? Justifier.
2. Quel est le signe de la charge A ? De la charge B ?
3. Pour une charge ponctuelle, où le champ est-il le plus intense ? Comment le voit-on ?
4. On place un électron au centre de la carte C. Dans quel sens la force s’exerce-t-elle ?

::: corrige
1. La carte C : les lignes sont parallèles, de même sens et régulièrement espacées.
2. A est négative : les lignes sont orientées vers elle. B est positive : les lignes s’en éloignent.
3. Près de la charge : les lignes y sont plus serrées.
4. Vers la plaque positive, à gauche : la charge de l’électron est négative, donc la force est de sens opposé au champ.
:::

#### Exercice Comparer deux interactions
Dans l’atome d’hydrogène, le proton et l’électron sont distants de $5{,}3 \times 10^{-11}$ m. Masses : proton $1{,}67 \times 10^{-27}$ kg ; électron $9{,}11 \times 10^{-31}$ kg.
1. Calculer la valeur de la force électrostatique entre les deux particules.
2. Calculer la valeur de la force de gravitation.
3. Calculer le quotient de la première par la seconde.
4. Laquelle assure la cohésion de l’atome ? Laquelle domine entre la Terre et la Lune ? Pourquoi ?

::: corrige
1. $F_{e} = 9{,}0 \times 10^{9} \times \dfrac{(1{,}60 \times 10^{-19})^{2}}{(5{,}3 \times 10^{-11})^{2}} \approx 8{,}2 \times 10^{-8}$ N.
2. $F_{g} = 6{,}67 \times 10^{-11} \times \dfrac{1{,}67 \times 10^{-27} \times 9{,}11 \times 10^{-31}}{(5{,}3 \times 10^{-11})^{2}} \approx 3{,}6 \times 10^{-47}$ N.
3. $\dfrac{8{,}2 \times 10^{-8}}{3{,}6 \times 10^{-47}} \approx 2{,}3 \times 10^{39}$
4. L’interaction électrostatique dans l’atome. Entre la Terre et la Lune, c’est la gravitation : ces astres sont électriquement neutres et leur masse est énorme.
:::

#### Exercice Une goutte entre deux plaques
Entre deux plaques parallèles, le champ électrostatique est uniforme : $E = 2{,}0 \times 10^{4}$ N·C⁻¹. Une goutte d’huile de masse $6{,}5 \times 10^{-15}$ kg porte une charge $q$. Le champ est vertical et dirigé vers le bas. La goutte est immobile.
1. Quelles sont les deux forces qui s’exercent sur la goutte ? On néglige l’action de l’air.
2. Quelle relation existe entre elles ? Pourquoi ?
3. Quel est le signe de $q$ ?
4. Calculer $|q|$. À combien de charges élémentaires cela correspond-il ?

::: corrige
1. Le poids $\vec{P}$, vertical vers le bas, et la force électrostatique $\vec{F}$.
2. Elles se compensent, $\vec{F} = -\vec{P}$, d’après le principe d’inertie : la goutte est immobile.
3. $\vec{F}$ est dirigée vers le haut et $\vec{E}$ vers le bas : $q$ est **négative**.
4. $|q| \times E = m \times g$, donc $|q| = \dfrac{6{,}5 \times 10^{-15} \times 9{,}81}{2{,}0 \times 10^{4}} \approx 3{,}2 \times 10^{-18}$ C. $\dfrac{3{,}2 \times 10^{-18}}{1{,}60 \times 10^{-19}} = 20$ : environ $20$ charges élémentaires.
:::

### Niveau 4 · Problèmes

#### Exercice Trois charges alignées
Trois charges sont alignées dans l’ordre A, B, C : $q_{A} = +4{,}0$ nC, $q_{B} = +1{,}0$ nC et $q_{C} = +4{,}0$ nC. $\text{AB} = 2{,}0$ cm et $\text{BC} = 4{,}0$ cm.
1. Calculer la valeur de la force exercée par A sur B.
2. Calculer la valeur de la force exercée par C sur B.
3. Représenter ces deux forces sur un schéma.
4. Quels sont le sens et la valeur de la somme de ces deux forces ?
5. Où faudrait-il placer B entre A et C pour que la somme des forces soit nulle ?

::: corrige
1. $F_{\text{A/B}} = 9{,}0 \times 10^{9} \times \dfrac{4{,}0 \times 10^{-9} \times 1{,}0 \times 10^{-9}}{(2{,}0 \times 10^{-2})^{2}} = 9{,}0 \times 10^{-5}$ N.
2. La distance est doublée, la force est divisée par $4$ : $2{,}25 \times 10^{-5}$ N, soit environ $2{,}3 \times 10^{-5}$ N.
3. A repousse B vers C ; C repousse B vers A. La première flèche est $4$ fois plus longue que la seconde.
4. Elle est dirigée vers C : $9{,}0 \times 10^{-5} - 2{,}25 \times 10^{-5} = 6{,}75 \times 10^{-5}$ N, soit environ $6{,}8 \times 10^{-5}$ N.
5. Au milieu de [AC], à $3{,}0$ cm de chaque charge : A et C portent la même charge.
:::

#### Exercice Le pendule électrostatique
Une boule de masse $0{,}50$ g est suspendue à un fil. Elle porte la charge $q = 2{,}0 \times 10^{-8}$ C et se trouve dans un champ uniforme horizontal $E = 1{,}0 \times 10^{5}$ N·C⁻¹. À l’équilibre, le fil fait un angle $\alpha$ avec la verticale.

<figure class="fig"><svg viewBox="0 0 230 190" width="230" height="190" font-family="Inter"><line x1="60.0" y1="18.0" x2="160.0" y2="18.0" stroke="#0A0F1F" stroke-width="2"/><line x1="100.0" y1="18.0" x2="136.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="100.0" y1="18.0" x2="100.0" y2="112.0" stroke="#C9CFDF" stroke-width="1.4" stroke-dasharray="5 4"/><text x="110.0" y="88.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">α</text><circle cx="139.0" cy="114.0" r="9.0" fill="#FF5A4E" stroke="#0A0F1F" stroke-width="1.7"/><line x1="20.0" y1="60.0" x2="59.0" y2="60.0" stroke="#2F5BFF" stroke-width="2.2"/><polygon points="62.0,60.0 54.7,56.7 54.7,63.3" fill="#2F5BFF"/><line x1="20.0" y1="90.0" x2="59.0" y2="90.0" stroke="#2F5BFF" stroke-width="2.2"/><polygon points="62.0,90.0 54.7,86.7 54.7,93.3" fill="#2F5BFF"/><line x1="20.0" y1="120.0" x2="59.0" y2="120.0" stroke="#2F5BFF" stroke-width="2.2"/><polygon points="62.0,120.0 54.7,116.7 54.7,123.3" fill="#2F5BFF"/><text x="37.0" y="148.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">E</text><path d="M36.0 135.0H48.0M44.5 132.0L48.0 135.0L44.5 138.0" fill="none" stroke="#2F5BFF" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><line x1="139.0" y1="114.0" x2="139.0" y2="171.0" stroke="#0A0F1F" stroke-width="2.6"/><polygon points="139.0,174.0 143.1,164.9 134.9,164.9" fill="#0A0F1F"/><circle cx="139.0" cy="114.0" r="3.0" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="147.0" y="174.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">P</text><path d="M146.0 161.0H158.0M154.5 158.0L158.0 161.0L154.5 164.0" fill="none" stroke="#0A0F1F" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="139.0" y1="114.0" x2="160.0" y2="114.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="163.0,114.0 153.9,109.9 153.9,118.1" fill="#FF5A4E"/><circle cx="139.0" cy="114.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="167.0" y="110.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">F</text><path d="M166.0 97.0H178.0M174.5 94.0L178.0 97.0L174.5 100.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


1. Calculer la valeur du poids $\vec{P}$ et de la force électrostatique $\vec{F}$.
2. Citer la troisième force qui s’exerce sur la boule.
3. À l’équilibre, la somme des trois forces est nulle. Montrer que $\tan \alpha = \dfrac{F}{P}$.
4. Calculer l’angle $\alpha$.

::: corrige
1. $P = 0{,}50 \times 10^{-3} \times 9{,}81 \approx 4{,}9 \times 10^{-3}$ N et $F = 2{,}0 \times 10^{-8} \times 1{,}0 \times 10^{5} = 2{,}0 \times 10^{-3}$ N.
2. La tension $\vec{T}$ du fil, dirigée le long du fil, vers le haut.
3. $\vec{T}$ compense $\vec{P} + \vec{F}$, qui a donc la direction du fil. $\vec{P}$ (vertical) et $\vec{F}$ (horizontal) sont les côtés de l’angle droit d’un triangle rectangle : $\tan \alpha = \dfrac{F}{P}$.
4. $\tan \alpha = \dfrac{2{,}0 \times 10^{-3}}{4{,}9 \times 10^{-3}} \approx 0{,}41$, donc $\alpha$ est d’environ $22^\circ$.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
La Lune a une masse $M_{L} = 7{,}35 \times 10^{22}$ kg et un rayon $R_{L} = 1{,}74 \times 10^{6}$ m.
1. Donner l’expression vectorielle du champ de gravitation créé par la Lune à la distance $d$ de son centre. Préciser $\vec{u}$ sur un schéma.
2. Calculer sa valeur à la surface de la Lune.
3. Représenter quelques lignes de champ autour de la Lune.
4. Un module de masse $2{,}0 \times 10^{3}$ kg est posé sur la Lune. Calculer la force de gravitation qu’il subit.
5. À quelle distance du centre de la Lune le champ est-il divisé par $4$ ?

::: corrige
1. $\vec{\mathcal{G}} = -G \times \dfrac{M_{L}}{d^{2}}\,\vec{u}$, avec $\vec{u}$ unitaire, dirigé du centre de la Lune vers le point considéré.
2. $\mathcal{G} = 6{,}67 \times 10^{-11} \times \dfrac{7{,}35 \times 10^{22}}{(1{,}74 \times 10^{6})^{2}} \approx 1{,}62$ N·kg⁻¹.
3. Des demi-droites orientées vers le centre de la Lune.
4. $F = 2{,}0 \times 10^{3} \times 1{,}62 \approx 3{,}2 \times 10^{3}$ N.
5. Le champ varie en $\dfrac{1}{d^{2}}$ : il faut doubler la distance, $d = 2 \times R_{L} = 3{,}48 \times 10^{6}$ m.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Dans un cristal de chlorure de sodium, un ion $\ce{Na+}$ et un ion $\ce{Cl-}$ voisins sont distants de $2{,}8 \times 10^{-10}$ m.
1. Donner la charge de chaque ion, en coulomb.
2. Énoncer la loi de Coulomb.
3. Calculer la valeur de la force exercée par l’ion $\ce{Na+}$ sur l’ion $\ce{Cl-}$.
4. Représenter les deux ions et les forces d’interaction.
5. Donner une analogie et une différence entre cette interaction et la gravitation.

::: corrige
1. $+1{,}60 \times 10^{-19}$ C et $-1{,}60 \times 10^{-19}$ C.
2. Deux charges ponctuelles exercent l’une sur l’autre des forces portées par la droite qui les joint, de même valeur $F = k \times \dfrac{|q_{A} \times q_{B}|}{d^{2}}$, attractives si les charges sont de signes contraires, répulsives sinon.
3. $F = 9{,}0 \times 10^{9} \times \dfrac{(1{,}60 \times 10^{-19})^{2}}{(2{,}8 \times 10^{-10})^{2}} \approx 2{,}9 \times 10^{-9}$ N.
4. Deux flèches de même longueur, portées par la droite des deux ions et dirigées l’une vers l’autre.
5. Analogie : la valeur varie en $\dfrac{1}{d^{2}}$. Différence : la gravitation est toujours attractive.
:::

#### Exercice Défi : entre la Terre et la Lune {Approfondissement}
Entre la Terre (masse $M_{T}$) et la Lune (masse $M_{L}$), il existe un point N où les champs de gravitation des deux astres se compensent. La masse de la Terre vaut $81$ fois celle de la Lune. La distance entre leurs centres est $D = 3{,}84 \times 10^{5}$ km. On note $x$ la distance du centre de la Terre à N.
1. Justifier que N est sur le segment qui joint les deux centres.
2. Écrire l’égalité des valeurs des deux champs en N.
3. En déduire que $\dfrac{x}{D - x} = 9$.
4. Calculer $x$. Conclure.

::: corrige
1. Les deux champs doivent avoir la même direction et des sens opposés : N est sur la droite des centres, entre les deux astres, où chacun attire de son côté.
2. $G \times \dfrac{M_{T}}{x^{2}} = G \times \dfrac{M_{L}}{(D - x)^{2}}$
3. $\dfrac{x^{2}}{(D - x)^{2}} = \dfrac{M_{T}}{M_{L}} = 81$. Les deux distances sont positives, donc $\dfrac{x}{D - x} = \sqrt{81} = 9$.
4. $x = 9D - 9x$, donc $x = \dfrac{9}{10} \times D \approx 3{,}46 \times 10^{5}$ km. Le point N est beaucoup plus proche de la Lune que de la Terre.
:::
