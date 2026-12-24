---
titre: Ondes mécaniques
niveau: 1re spé
matiere: physique-chimie
numero: 18
objectifs: Décrire une onde progressive | Utiliser célérité et retard | Distinguer période et longueur d’onde | Exploiter λ = c × T
---

## Le cours

### 1. L’onde mécanique progressive

::: def
Une **onde mécanique progressive** est la propagation d’une **perturbation** dans un milieu **matériel**, **sans transport de matière** mais avec transport d’énergie.
:::

::: exemple
| Onde | Milieu | Grandeur perturbée |
|---|---|---|
| vague, houle | surface de l’eau | hauteur de l’eau |
| son | air, eau, solide | pression |
| onde sismique | roches | position du sol |
| onde sur une corde | corde | position de la corde |
:::

::: astuce Comprendre la propagation
Le milieu est formé de parties qui se touchent. Une partie déplacée agit sur sa voisine, qui se met à bouger à son tour, puis reprend sa place. Le son ne se propage donc pas dans le vide : il n’y a pas de matière.
:::

### 2. Célérité et retard

::: formule
La **célérité** $c$ est la vitesse de propagation de la perturbation :

$$c = \dfrac{d}{\Delta t}$$

$c$ en m·s⁻¹, $d$ en m, $\Delta t$ en s.
:::

::: def Le retard
Le point B, situé plus loin que A, subit la même perturbation que A, mais avec un **retard** $\tau = \dfrac{\text{AB}}{c}$.
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 280 144" width="280" height="144" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="104.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="120.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="89.0" y1="34.0" x2="89.0" y2="104.0" stroke="#C9CFDF" stroke-width="1"/><text x="89.0" y="120.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="144.0" y1="34.0" x2="144.0" y2="104.0" stroke="#C9CFDF" stroke-width="1"/><text x="144.0" y="120.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="199.0" y1="34.0" x2="199.0" y2="104.0" stroke="#C9CFDF" stroke-width="1"/><text x="199.0" y="120.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="254.0" y1="34.0" x2="254.0" y2="104.0" stroke="#C9CFDF" stroke-width="1"/><text x="254.0" y="120.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="34.0" y1="104.0" x2="254.0" y2="104.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="108.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="80.7" x2="254.0" y2="80.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="84.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="57.3" x2="254.0" y2="57.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="61.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="34.0" x2="254.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="104.0" x2="265.0" y2="104.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="268.0,104.0 261.6,101.1 261.6,106.9" fill="#0A0F1F"/><line x1="34.0" y1="104.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">à t₁ : hauteur (cm)</text><text x="264.0" y="137.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">x (m)</text><path d="M34.0 104.0L35.4 104.0L36.8 104.0L38.1 104.0L39.5 104.0L40.9 104.0L42.2 104.0L43.6 104.0L45.0 104.0L46.4 104.0L47.8 104.0L49.1 104.0L50.5 104.0L51.9 104.0L53.2 104.0L54.6 104.0L56.0 104.0L57.4 103.9L58.8 103.9L60.1 103.8L61.5 103.7L62.9 103.5L64.2 103.1L65.6 102.7L67.0 102.0L68.4 101.1L69.8 99.8L71.1 98.2L72.5 96.1L73.9 93.5L75.2 90.4L76.6 86.8L78.0 82.8L79.4 78.5L80.8 74.1L82.1 69.7L83.5 65.7L84.9 62.2L86.2 59.6L87.6 57.9L89.0 57.3L90.4 57.9L91.8 59.6L93.1 62.2L94.5 65.7L95.9 69.7L97.2 74.1L98.6 78.5L100.0 82.8L101.4 86.8L102.8 90.4L104.1 93.5L105.5 96.1L106.9 98.2L108.2 99.8L109.6 101.1L111.0 102.0L112.4 102.7L113.8 103.1L115.1 103.5L116.5 103.7L117.9 103.8L119.2 103.9L120.6 103.9L122.0 104.0L123.4 104.0L124.8 104.0L126.1 104.0L127.5 104.0L128.9 104.0L130.2 104.0L131.6 104.0L133.0 104.0L134.4 104.0L135.8 104.0L137.1 104.0L138.5 104.0L139.9 104.0L141.2 104.0L142.6 104.0L144.0 104.0L145.4 104.0L146.8 104.0L148.1 104.0L149.5 104.0L150.9 104.0L152.2 104.0L153.6 104.0L155.0 104.0L156.4 104.0L157.8 104.0L159.1 104.0L160.5 104.0L161.9 104.0L163.2 104.0L164.6 104.0L166.0 104.0L167.4 104.0L168.8 104.0L170.1 104.0L171.5 104.0L172.9 104.0L174.2 104.0L175.6 104.0L177.0 104.0L178.4 104.0L179.8 104.0L181.1 104.0L182.5 104.0L183.9 104.0L185.2 104.0L186.6 104.0L188.0 104.0L189.4 104.0L190.8 104.0L192.1 104.0L193.5 104.0L194.9 104.0L196.2 104.0L197.6 104.0L199.0 104.0L200.4 104.0L201.8 104.0L203.1 104.0L204.5 104.0L205.9 104.0L207.2 104.0L208.6 104.0L210.0 104.0L211.4 104.0L212.8 104.0L214.1 104.0L215.5 104.0L216.9 104.0L218.2 104.0L219.6 104.0L221.0 104.0L222.4 104.0L223.8 104.0L225.1 104.0L226.5 104.0L227.9 104.0L229.2 104.0L230.6 104.0L232.0 104.0L233.4 104.0L234.8 104.0L236.1 104.0L237.5 104.0L238.9 104.0L240.2 104.0L241.6 104.0L243.0 104.0L244.4 104.0L245.8 104.0L247.1 104.0L248.5 104.0L249.9 104.0L251.2 104.0L252.6 104.0L254.0 104.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure><figure class="fig"><svg viewBox="0 0 280 144" width="280" height="144" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="104.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="120.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="89.0" y1="34.0" x2="89.0" y2="104.0" stroke="#C9CFDF" stroke-width="1"/><text x="89.0" y="120.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="144.0" y1="34.0" x2="144.0" y2="104.0" stroke="#C9CFDF" stroke-width="1"/><text x="144.0" y="120.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="199.0" y1="34.0" x2="199.0" y2="104.0" stroke="#C9CFDF" stroke-width="1"/><text x="199.0" y="120.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="254.0" y1="34.0" x2="254.0" y2="104.0" stroke="#C9CFDF" stroke-width="1"/><text x="254.0" y="120.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="34.0" y1="104.0" x2="254.0" y2="104.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="108.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="80.7" x2="254.0" y2="80.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="84.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="57.3" x2="254.0" y2="57.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="61.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="34.0" x2="254.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="104.0" x2="265.0" y2="104.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="268.0,104.0 261.6,101.1 261.6,106.9" fill="#0A0F1F"/><line x1="34.0" y1="104.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">à t₂ : hauteur (cm)</text><text x="264.0" y="137.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">x (m)</text><path d="M34.0 104.0L35.4 104.0L36.8 104.0L38.1 104.0L39.5 104.0L40.9 104.0L42.2 104.0L43.6 104.0L45.0 104.0L46.4 104.0L47.8 104.0L49.1 104.0L50.5 104.0L51.9 104.0L53.2 104.0L54.6 104.0L56.0 104.0L57.4 104.0L58.8 104.0L60.1 104.0L61.5 104.0L62.9 104.0L64.2 104.0L65.6 104.0L67.0 104.0L68.4 104.0L69.8 104.0L71.1 104.0L72.5 104.0L73.9 104.0L75.2 104.0L76.6 104.0L78.0 104.0L79.4 104.0L80.8 104.0L82.1 104.0L83.5 104.0L84.9 104.0L86.2 104.0L87.6 104.0L89.0 104.0L90.4 104.0L91.8 104.0L93.1 104.0L94.5 104.0L95.9 104.0L97.2 104.0L98.6 104.0L100.0 104.0L101.4 104.0L102.8 104.0L104.1 104.0L105.5 104.0L106.9 104.0L108.2 104.0L109.6 104.0L111.0 104.0L112.4 104.0L113.8 104.0L115.1 104.0L116.5 104.0L117.9 104.0L119.2 104.0L120.6 104.0L122.0 104.0L123.4 104.0L124.8 104.0L126.1 104.0L127.5 104.0L128.9 104.0L130.2 104.0L131.6 104.0L133.0 104.0L134.4 104.0L135.8 104.0L137.1 104.0L138.5 104.0L139.9 103.9L141.2 103.9L142.6 103.8L144.0 103.7L145.4 103.5L146.8 103.1L148.1 102.7L149.5 102.0L150.9 101.1L152.2 99.8L153.6 98.2L155.0 96.1L156.4 93.5L157.8 90.4L159.1 86.8L160.5 82.8L161.9 78.5L163.2 74.1L164.6 69.7L166.0 65.7L167.4 62.2L168.8 59.6L170.1 57.9L171.5 57.3L172.9 57.9L174.2 59.6L175.6 62.2L177.0 65.7L178.4 69.7L179.8 74.1L181.1 78.5L182.5 82.8L183.9 86.8L185.2 90.4L186.6 93.5L188.0 96.1L189.4 98.2L190.8 99.8L192.1 101.1L193.5 102.0L194.9 102.7L196.2 103.1L197.6 103.5L199.0 103.7L200.4 103.8L201.8 103.9L203.1 103.9L204.5 104.0L205.9 104.0L207.2 104.0L208.6 104.0L210.0 104.0L211.4 104.0L212.8 104.0L214.1 104.0L215.5 104.0L216.9 104.0L218.2 104.0L219.6 104.0L221.0 104.0L222.4 104.0L223.8 104.0L225.1 104.0L226.5 104.0L227.9 104.0L229.2 104.0L230.6 104.0L232.0 104.0L233.4 104.0L234.8 104.0L236.1 104.0L237.5 104.0L238.9 104.0L240.2 104.0L241.6 104.0L243.0 104.0L244.4 104.0L245.8 104.0L247.1 104.0L248.5 104.0L249.9 104.0L251.2 104.0L252.6 104.0L254.0 104.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure></div>


La perturbation a avancé de $3$ m entre les instants $t_{1}$ et $t_{2}$.

::: prop
La célérité dépend du **milieu**. Le son se propage à environ $340$ m·s⁻¹ dans l’air, $1\,500$ m·s⁻¹ dans l’eau et $5\,000$ m·s⁻¹ dans l’acier.
:::

### 3. Ondes périodiques et sinusoïdales

::: def
Une onde est **périodique** si la perturbation se répète identique à elle-même à intervalles de temps égaux. Elle est **sinusoïdale** si son évolution suit une fonction sinus ou cosinus. Elle a une **double périodicité**.
:::

| | Période $T$ | Longueur d’onde $\lambda$ |
|---|---|---|
| **Périodicité** | temporelle | spatiale |
| **Définition** | plus petite durée au bout de laquelle un point retrouve le même état | plus petite distance entre deux points dans le même état |
| **Unité** | seconde (s) | mètre (m) |
| **Se lit sur** | un graphique en fonction du **temps** | un graphique en fonction de la **position** |

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 280 204" width="280" height="204" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="89.0" y1="34.0" x2="89.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="89.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="144.0" y1="34.0" x2="144.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="144.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="199.0" y1="34.0" x2="199.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="199.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="254.0" y1="34.0" x2="254.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="254.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="34.0" y1="164.0" x2="254.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="168.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">−3</text><line x1="34.0" y1="142.3" x2="254.0" y2="142.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="146.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">−2</text><line x1="34.0" y1="120.7" x2="254.0" y2="120.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="124.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">−1</text><line x1="34.0" y1="99.0" x2="254.0" y2="99.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="103.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="77.3" x2="254.0" y2="77.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="81.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="55.7" x2="254.0" y2="55.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="59.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="34.0" x2="254.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="99.0" x2="265.0" y2="99.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="268.0,99.0 261.6,96.1 261.6,101.9" fill="#0A0F1F"/><line x1="34.0" y1="164.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">y (cm)</text><text x="264.0" y="197.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">temps t (ms)</text><path d="M34.0 99.0L35.4 95.6L36.8 92.2L38.1 88.9L39.5 85.6L40.9 82.4L42.2 79.3L43.6 76.4L45.0 73.5L46.4 70.9L47.8 68.4L49.1 66.0L50.5 63.9L51.9 62.1L53.2 60.4L54.6 59.0L56.0 57.8L57.4 56.9L58.8 56.2L60.1 55.8L61.5 55.7L62.9 55.8L64.2 56.2L65.6 56.9L67.0 57.8L68.4 59.0L69.8 60.4L71.1 62.1L72.5 63.9L73.9 66.0L75.2 68.4L76.6 70.9L78.0 73.5L79.4 76.4L80.8 79.3L82.1 82.4L83.5 85.6L84.9 88.9L86.2 92.2L87.6 95.6L89.0 99.0L90.4 102.4L91.8 105.8L93.1 109.1L94.5 112.4L95.9 115.6L97.2 118.7L98.6 121.6L100.0 124.5L101.4 127.1L102.8 129.6L104.1 132.0L105.5 134.1L106.9 135.9L108.2 137.6L109.6 139.0L111.0 140.2L112.4 141.1L113.8 141.8L115.1 142.2L116.5 142.3L117.9 142.2L119.2 141.8L120.6 141.1L122.0 140.2L123.4 139.0L124.8 137.6L126.1 135.9L127.5 134.1L128.9 132.0L130.2 129.6L131.6 127.1L133.0 124.5L134.4 121.6L135.8 118.7L137.1 115.6L138.5 112.4L139.9 109.1L141.2 105.8L142.6 102.4L144.0 99.0L145.4 95.6L146.8 92.2L148.1 88.9L149.5 85.6L150.9 82.4L152.2 79.3L153.6 76.4L155.0 73.5L156.4 70.9L157.8 68.4L159.1 66.0L160.5 63.9L161.9 62.1L163.2 60.4L164.6 59.0L166.0 57.8L167.4 56.9L168.8 56.2L170.1 55.8L171.5 55.7L172.9 55.8L174.2 56.2L175.6 56.9L177.0 57.8L178.4 59.0L179.8 60.4L181.1 62.1L182.5 63.9L183.9 66.0L185.2 68.4L186.6 70.9L188.0 73.5L189.4 76.4L190.8 79.3L192.1 82.4L193.5 85.6L194.9 88.9L196.2 92.2L197.6 95.6L199.0 99.0L200.4 102.4L201.8 105.8L203.1 109.1L204.5 112.4L205.9 115.6L207.2 118.7L208.6 121.6L210.0 124.5L211.4 127.1L212.8 129.6L214.1 132.0L215.5 134.1L216.9 135.9L218.2 137.6L219.6 139.0L221.0 140.2L222.4 141.1L223.8 141.8L225.1 142.2L226.5 142.3L227.9 142.2L229.2 141.8L230.6 141.1L232.0 140.2L233.4 139.0L234.8 137.6L236.1 135.9L237.5 134.1L238.9 132.0L240.2 129.6L241.6 127.1L243.0 124.5L244.4 121.6L245.8 118.7L247.1 115.6L248.5 112.4L249.9 109.1L251.2 105.8L252.6 102.4L254.0 99.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="116.5" y="49.2" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">T = 4 ms</text></svg></figure><figure class="fig"><svg viewBox="0 0 280 204" width="280" height="204" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="89.0" y1="34.0" x2="89.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="89.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="144.0" y1="34.0" x2="144.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="144.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="199.0" y1="34.0" x2="199.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="199.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="254.0" y1="34.0" x2="254.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="254.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="34.0" y1="164.0" x2="254.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="168.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">−3</text><line x1="34.0" y1="142.3" x2="254.0" y2="142.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="146.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">−2</text><line x1="34.0" y1="120.7" x2="254.0" y2="120.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="124.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">−1</text><line x1="34.0" y1="99.0" x2="254.0" y2="99.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="103.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="77.3" x2="254.0" y2="77.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="81.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="55.7" x2="254.0" y2="55.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="59.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="34.0" x2="254.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="99.0" x2="265.0" y2="99.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="268.0,99.0 261.6,96.1 261.6,101.9" fill="#0A0F1F"/><line x1="34.0" y1="164.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">y (cm)</text><text x="264.0" y="197.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">position x (m)</text><path d="M34.0 99.0L35.4 94.5L36.8 90.0L38.1 85.6L39.5 81.4L40.9 77.3L42.2 73.5L43.6 70.0L45.0 66.8L46.4 63.9L47.8 61.5L49.1 59.4L50.5 57.8L51.9 56.6L53.2 55.9L54.6 55.7L56.0 55.9L57.4 56.6L58.8 57.8L60.1 59.4L61.5 61.5L62.9 63.9L64.2 66.8L65.6 70.0L67.0 73.5L68.4 77.3L69.8 81.4L71.1 85.6L72.5 90.0L73.9 94.5L75.2 99.0L76.6 103.5L78.0 108.0L79.4 112.4L80.8 116.6L82.1 120.7L83.5 124.5L84.9 128.0L86.2 131.2L87.6 134.1L89.0 136.5L90.4 138.6L91.8 140.2L93.1 141.4L94.5 142.1L95.9 142.3L97.2 142.1L98.6 141.4L100.0 140.2L101.4 138.6L102.8 136.5L104.1 134.1L105.5 131.2L106.9 128.0L108.2 124.5L109.6 120.7L111.0 116.6L112.4 112.4L113.8 108.0L115.1 103.5L116.5 99.0L117.9 94.5L119.2 90.0L120.6 85.6L122.0 81.4L123.4 77.3L124.8 73.5L126.1 70.0L127.5 66.8L128.9 63.9L130.2 61.5L131.6 59.4L133.0 57.8L134.4 56.6L135.8 55.9L137.1 55.7L138.5 55.9L139.9 56.6L141.2 57.8L142.6 59.4L144.0 61.5L145.4 63.9L146.8 66.8L148.1 70.0L149.5 73.5L150.9 77.3L152.2 81.4L153.6 85.6L155.0 90.0L156.4 94.5L157.8 99.0L159.1 103.5L160.5 108.0L161.9 112.4L163.2 116.6L164.6 120.7L166.0 124.5L167.4 128.0L168.8 131.2L170.1 134.1L171.5 136.5L172.9 138.6L174.2 140.2L175.6 141.4L177.0 142.1L178.4 142.3L179.8 142.1L181.1 141.4L182.5 140.2L183.9 138.6L185.2 136.5L186.6 134.1L188.0 131.2L189.4 128.0L190.8 124.5L192.1 120.7L193.5 116.6L194.9 112.4L196.2 108.0L197.6 103.5L199.0 99.0L200.4 94.5L201.8 90.0L203.1 85.6L204.5 81.4L205.9 77.3L207.2 73.5L208.6 70.0L210.0 66.8L211.4 63.9L212.8 61.5L214.1 59.4L215.5 57.8L216.9 56.6L218.2 55.9L219.6 55.7L221.0 55.9L222.4 56.6L223.8 57.8L225.1 59.4L226.5 61.5L227.9 63.9L229.2 66.8L230.6 70.0L232.0 73.5L233.4 77.3L234.8 81.4L236.1 85.6L237.5 90.0L238.9 94.5L240.2 99.0L241.6 103.5L243.0 108.0L244.4 112.4L245.8 116.6L247.1 120.7L248.5 124.5L249.9 128.0L251.2 131.2L252.6 134.1L254.0 136.5" fill="none" stroke="#0E8F70" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="100.0" y="49.2" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">λ = 3 m</text></svg></figure></div>


::: formule Relation entre λ, c et T
Pendant une période $T$, l’onde avance d’une longueur d’onde $\lambda$ :

$$\lambda = c \times T = \dfrac{c}{f}$$

$\lambda$ en m, $c$ en m·s⁻¹, $T$ en s, $f = \dfrac{1}{T}$ en Hz.
:::

::: attention
La période $T$ et la fréquence $f$ sont fixées par la **source**. La célérité $c$ dépend du **milieu**. La longueur d’onde $\lambda$ dépend donc des **deux**.
:::

### 4. Représenter une onde avec Python

::: methode
```
import matplotlib.pyplot as plt
from math import sin, pi

A = 2.0      # amplitude (cm)
T = 0.50     # periode (s)
c = 4.0      # celerite (m/s)
t = 0.25     # instant choisi (s)
x = [0.02 * i for i in range(301)]          # de 0 a 6 m
y = [A * sin(2 * pi * (t / T - xi / (c * T))) for xi in x]
plt.plot(x, y)
plt.xlabel("x (m)")
plt.ylabel("y (cm)")
plt.show()
```
En changeant `t`, on voit l’onde avancer. En changeant `A`, on modifie la hauteur des vagues. En changeant `T`, on modifie leur longueur.
:::

## Exercices

*Célérité du son dans l’air : $340$ m·s⁻¹ ; dans l’eau : $1{,}50 \times 10^{3}$ m·s⁻¹.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Une onde transporte de l’… mais pas de matière.
2. La périodicité spatiale d’une onde est la …
3. La longueur d’onde est le produit de la célérité par la …
4. La fréquence d’une onde est fixée par la …

::: corrige
1. énergie
2. longueur d’onde
3. période
4. source
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Une bouée sur la houle est emportée vers la plage à la vitesse des vagues.
2. Le son se propage plus vite dans l’eau que dans l’air.
3. Sur un graphique dont l’axe horizontal est le temps, on lit la longueur d’onde.
4. Quand un son passe de l’air à l’eau, sa fréquence ne change pas.

::: corrige
1. **Faux.** Elle monte et descend sur place : l’onde ne transporte **pas de matière**.
2. **Vrai.**
3. **Faux.** On lit la **période** $T$.
4. **Vrai.** Elle est fixée par la source ; c’est la longueur d’onde qui change.
:::

#### Exercice Calculer une célérité, un retard {Échauffement}
1. Une perturbation parcourt $6{,}0$ m sur une corde en $0{,}75$ s. Calculer sa célérité.
2. On voit un éclair, puis on entend le tonnerre $4{,}5$ s plus tard. À quelle distance est tombée la foudre ? La lumière arrive presque instantanément.
3. Deux micros sont distants de $85$ cm dans l’air. Un son arrive au premier, puis au second. Calculer le retard, en ms.

::: corrige
1. $c = \dfrac{6{,}0}{0{,}75} = 8{,}0$ m·s⁻¹.
2. $d = 340 \times 4{,}5 = 1\,530$ m : environ $1{,}5$ km.
3. $\tau = \dfrac{0{,}85}{340} = 2{,}5 \times 10^{-3}$ s, soit $2{,}5$ ms.
:::

#### Exercice Utiliser la relation {Échauffement}
1. Un son de fréquence $440$ Hz se propage dans l’air. Calculer sa longueur d’onde.
2. Calculer la longueur d’onde du même son dans l’eau.
3. Une houle a une longueur d’onde de $60$ m et une période de $6{,}0$ s. Calculer sa célérité.
4. Des ultrasons ont dans l’air une longueur d’onde de $8{,}5$ mm. Calculer leur fréquence.

::: corrige
1. $\lambda = \dfrac{340}{440} \approx 0{,}773$ m.
2. $\lambda = \dfrac{1{,}50 \times 10^{3}}{440} \approx 3{,}41$ m.
3. $c = \dfrac{60}{6{,}0} = 10$ m·s⁻¹.
4. $f = \dfrac{340}{8{,}5 \times 10^{-3}} = 4{,}0 \times 10^{4}$ Hz, soit $40$ kHz.
:::

### Niveau 2 · Lire des graphiques

#### Exercice Temps ou position ? {Échauffement}
Voici deux représentations de la même onde sinusoïdale à la surface de l’eau.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 280 194" width="280" height="194" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="170.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="89.0" y1="34.0" x2="89.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="89.0" y="170.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,4</text><line x1="144.0" y1="34.0" x2="144.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="144.0" y="170.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,8</text><line x1="199.0" y1="34.0" x2="199.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="199.0" y="170.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1,2</text><line x1="254.0" y1="34.0" x2="254.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="254.0" y="170.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1,6</text><line x1="34.0" y1="154.0" x2="254.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="158.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">−2</text><line x1="34.0" y1="124.0" x2="254.0" y2="124.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="128.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">−1</text><line x1="34.0" y1="94.0" x2="254.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="98.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="64.0" x2="254.0" y2="64.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="68.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="34.0" x2="254.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="94.0" x2="265.0" y2="94.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="268.0,94.0 261.6,91.1 261.6,96.9" fill="#0A0F1F"/><line x1="34.0" y1="154.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">graphique 1 : hauteur (cm)</text><text x="264.0" y="187.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">t (s)</text><path d="M34.0 94.0L35.4 90.5L36.8 87.0L38.1 83.5L39.5 80.1L40.9 76.8L42.2 73.6L43.6 70.5L45.0 67.5L46.4 64.8L47.8 62.2L49.1 59.8L50.5 57.6L51.9 55.6L53.2 53.9L54.6 52.4L56.0 51.2L57.4 50.2L58.8 49.6L60.1 49.1L61.5 49.0L62.9 49.1L64.2 49.6L65.6 50.2L67.0 51.2L68.4 52.4L69.8 53.9L71.1 55.6L72.5 57.6L73.9 59.8L75.2 62.2L76.6 64.8L78.0 67.5L79.4 70.5L80.8 73.6L82.1 76.8L83.5 80.1L84.9 83.5L86.2 87.0L87.6 90.5L89.0 94.0L90.4 97.5L91.8 101.0L93.1 104.5L94.5 107.9L95.9 111.2L97.2 114.4L98.6 117.5L100.0 120.5L101.4 123.2L102.8 125.8L104.1 128.2L105.5 130.4L106.9 132.4L108.2 134.1L109.6 135.6L111.0 136.8L112.4 137.8L113.7 138.4L115.1 138.9L116.5 139.0L117.9 138.9L119.2 138.4L120.6 137.8L122.0 136.8L123.4 135.6L124.8 134.1L126.1 132.4L127.5 130.4L128.9 128.2L130.2 125.8L131.6 123.2L133.0 120.5L134.4 117.5L135.8 114.4L137.1 111.2L138.5 107.9L139.9 104.5L141.2 101.0L142.6 97.5L144.0 94.0L145.4 90.5L146.8 87.0L148.1 83.5L149.5 80.1L150.9 76.8L152.2 73.6L153.6 70.5L155.0 67.5L156.4 64.8L157.8 62.2L159.1 59.8L160.5 57.6L161.9 55.6L163.2 53.9L164.6 52.4L166.0 51.2L167.4 50.2L168.8 49.6L170.1 49.1L171.5 49.0L172.9 49.1L174.2 49.6L175.6 50.2L177.0 51.2L178.4 52.4L179.8 53.9L181.1 55.6L182.5 57.6L183.9 59.8L185.2 62.2L186.6 64.8L188.0 67.5L189.4 70.5L190.7 73.6L192.1 76.8L193.5 80.1L194.9 83.5L196.2 87.0L197.6 90.5L199.0 94.0L200.4 97.5L201.7 101.0L203.1 104.5L204.5 107.9L205.9 111.2L207.2 114.4L208.6 117.5L210.0 120.5L211.4 123.2L212.8 125.8L214.1 128.2L215.5 130.4L216.9 132.4L218.2 134.1L219.6 135.6L221.0 136.8L222.4 137.8L223.7 138.4L225.1 138.9L226.5 139.0L227.9 138.9L229.2 138.4L230.6 137.8L232.0 136.8L233.4 135.6L234.7 134.1L236.1 132.4L237.5 130.4L238.9 128.2L240.2 125.8L241.6 123.2L243.0 120.5L244.4 117.5L245.8 114.4L247.1 111.2L248.5 107.9L249.9 104.5L251.2 101.0L252.6 97.5L254.0 94.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure><figure class="fig"><svg viewBox="0 0 280 194" width="280" height="194" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="170.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="89.0" y1="34.0" x2="89.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="89.0" y="170.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="144.0" y1="34.0" x2="144.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="144.0" y="170.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">40</text><line x1="199.0" y1="34.0" x2="199.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="199.0" y="170.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">60</text><line x1="254.0" y1="34.0" x2="254.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="254.0" y="170.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">80</text><line x1="34.0" y1="154.0" x2="254.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="158.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">−2</text><line x1="34.0" y1="124.0" x2="254.0" y2="124.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="128.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">−1</text><line x1="34.0" y1="94.0" x2="254.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="98.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="64.0" x2="254.0" y2="64.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="68.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="34.0" x2="254.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="94.0" x2="265.0" y2="94.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="268.0,94.0 261.6,91.1 261.6,96.9" fill="#0A0F1F"/><line x1="34.0" y1="154.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">graphique 2 : hauteur (cm)</text><text x="264.0" y="187.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">x (cm)</text><path d="M34.0 94.0L35.4 90.5L36.8 87.0L38.1 83.5L39.5 80.1L40.9 76.8L42.2 73.6L43.6 70.5L45.0 67.5L46.4 64.8L47.8 62.2L49.1 59.8L50.5 57.6L51.9 55.6L53.2 53.9L54.6 52.4L56.0 51.2L57.4 50.2L58.8 49.6L60.1 49.1L61.5 49.0L62.9 49.1L64.2 49.6L65.6 50.2L67.0 51.2L68.4 52.4L69.8 53.9L71.1 55.6L72.5 57.6L73.9 59.8L75.2 62.2L76.6 64.8L78.0 67.5L79.4 70.5L80.8 73.6L82.1 76.8L83.5 80.1L84.9 83.5L86.2 87.0L87.6 90.5L89.0 94.0L90.4 97.5L91.8 101.0L93.1 104.5L94.5 107.9L95.9 111.2L97.2 114.4L98.6 117.5L100.0 120.5L101.4 123.2L102.8 125.8L104.1 128.2L105.5 130.4L106.9 132.4L108.2 134.1L109.6 135.6L111.0 136.8L112.4 137.8L113.8 138.4L115.1 138.9L116.5 139.0L117.9 138.9L119.2 138.4L120.6 137.8L122.0 136.8L123.4 135.6L124.8 134.1L126.1 132.4L127.5 130.4L128.9 128.2L130.2 125.8L131.6 123.2L133.0 120.5L134.4 117.5L135.8 114.4L137.1 111.2L138.5 107.9L139.9 104.5L141.2 101.0L142.6 97.5L144.0 94.0L145.4 90.5L146.8 87.0L148.1 83.5L149.5 80.1L150.9 76.8L152.2 73.6L153.6 70.5L155.0 67.5L156.4 64.8L157.8 62.2L159.1 59.8L160.5 57.6L161.9 55.6L163.2 53.9L164.6 52.4L166.0 51.2L167.4 50.2L168.8 49.6L170.1 49.1L171.5 49.0L172.9 49.1L174.2 49.6L175.6 50.2L177.0 51.2L178.4 52.4L179.8 53.9L181.1 55.6L182.5 57.6L183.9 59.8L185.2 62.2L186.6 64.8L188.0 67.5L189.4 70.5L190.8 73.6L192.1 76.8L193.5 80.1L194.9 83.5L196.2 87.0L197.6 90.5L199.0 94.0L200.4 97.5L201.8 101.0L203.1 104.5L204.5 107.9L205.9 111.2L207.2 114.4L208.6 117.5L210.0 120.5L211.4 123.2L212.8 125.8L214.1 128.2L215.5 130.4L216.9 132.4L218.2 134.1L219.6 135.6L221.0 136.8L222.4 137.8L223.8 138.4L225.1 138.9L226.5 139.0L227.9 138.9L229.2 138.4L230.6 137.8L232.0 136.8L233.4 135.6L234.8 134.1L236.1 132.4L237.5 130.4L238.9 128.2L240.2 125.8L241.6 123.2L243.0 120.5L244.4 117.5L245.8 114.4L247.1 111.2L248.5 107.9L249.9 104.5L251.2 101.0L252.6 97.5L254.0 94.0" fill="none" stroke="#0E8F70" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure></div>


1. Quel graphique montre l’évolution d’un point au cours du temps ? Lequel montre la surface de l’eau à un instant donné ?
2. Lire la période et la longueur d’onde.
3. Quelle est l’amplitude de l’onde ?
4. Calculer la célérité de l’onde et sa fréquence.

::: corrige
1. Le graphique 1 (axe du temps) montre l’évolution d’un point ; le graphique 2 (axe des positions) montre la surface à un instant donné.
2. $T = 0{,}80$ s et $\lambda = 40$ cm.
3. $1{,}5$ cm.
4. $c = \dfrac{\lambda}{T} = \dfrac{0{,}40}{0{,}80} = 0{,}50$ m·s⁻¹ et $f = \dfrac{1}{0{,}80} = 1{,}25$ Hz.
:::

#### Exercice Une perturbation sur une corde
On photographie une corde à deux instants séparés de $0{,}20$ s. La perturbation avance vers la droite.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 290 134" width="290" height="134" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="110.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="80.0" y1="34.0" x2="80.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="80.0" y="110.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1</text><line x1="126.0" y1="34.0" x2="126.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="126.0" y="110.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="172.0" y1="34.0" x2="172.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="172.0" y="110.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">3</text><line x1="218.0" y1="34.0" x2="218.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="218.0" y="110.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="264.0" y1="34.0" x2="264.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="264.0" y="110.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">5</text><line x1="34.0" y1="94.0" x2="264.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="98.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="64.0" x2="264.0" y2="64.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="68.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">10</text><line x1="34.0" y1="34.0" x2="264.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">20</text><line x1="34.0" y1="94.0" x2="275.0" y2="94.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="278.0,94.0 271.6,91.1 271.6,96.9" fill="#0A0F1F"/><line x1="34.0" y1="94.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">premier instant : y (cm)</text><text x="274.0" y="127.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">x (m)</text><path d="M34.0 94.0L57.0 94.0L75.4 64.0L84.6 94.0L264.0 94.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure><figure class="fig"><svg viewBox="0 0 290 134" width="290" height="134" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="110.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="80.0" y1="34.0" x2="80.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="80.0" y="110.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1</text><line x1="126.0" y1="34.0" x2="126.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="126.0" y="110.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="172.0" y1="34.0" x2="172.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="172.0" y="110.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">3</text><line x1="218.0" y1="34.0" x2="218.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="218.0" y="110.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="264.0" y1="34.0" x2="264.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="264.0" y="110.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">5</text><line x1="34.0" y1="94.0" x2="264.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="98.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="64.0" x2="264.0" y2="64.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="68.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">10</text><line x1="34.0" y1="34.0" x2="264.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">20</text><line x1="34.0" y1="94.0" x2="275.0" y2="94.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="278.0,94.0 271.6,91.1 271.6,96.9" fill="#0A0F1F"/><line x1="34.0" y1="94.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">second instant : y (cm)</text><text x="274.0" y="127.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">x (m)</text><path d="M34.0 94.0L172.0 94.0L190.4 64.0L199.6 94.0L264.0 94.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure></div>


1. Quelle distance la perturbation a-t-elle parcourue ? Quel point de la courbe faut-il repérer pour bien la mesurer ?
2. Calculer la célérité.
3. À quel instant, après la première photographie, l’avant de la perturbation atteint-il le point d’abscisse $4{,}6$ m ? L’avant est en $1{,}1$ m sur la première photographie.
4. Quelle est la durée du mouvement d’un point de la corde au passage de la perturbation ? Sa longueur est de $0{,}60$ m.

::: corrige
1. $3{,}4 - 0{,}9 = 2{,}5$ m, en repérant par exemple le sommet (ou l’avant : $3{,}6 - 1{,}1 = 2{,}5$ m).
2. $c = \dfrac{2{,}5}{0{,}20} = 12{,}5$ m·s⁻¹.
3. $\dfrac{4{,}6 - 1{,}1}{12{,}5} = 0{,}28$ s.
4. $\dfrac{0{,}60}{12{,}5} = 0{,}048$ s.
:::

#### Exercice Un écran d’oscilloscope
Un micro capte un son. Voici le signal obtenu. Une division horizontale représente $0{,}50$ ms.

<figure class="fig"><svg viewBox="0 0 292 228" width="292" height="228" font-family="Inter"><rect x="16.0" y="10.0" width="260.0" height="208.0" fill="#F6F9FF" stroke="#0A0F1F" stroke-width="1.7"/><line x1="42.0" y1="10.0" x2="42.0" y2="218.0" stroke="#C9CFDF" stroke-width="1"/><line x1="68.0" y1="10.0" x2="68.0" y2="218.0" stroke="#C9CFDF" stroke-width="1"/><line x1="94.0" y1="10.0" x2="94.0" y2="218.0" stroke="#C9CFDF" stroke-width="1"/><line x1="120.0" y1="10.0" x2="120.0" y2="218.0" stroke="#C9CFDF" stroke-width="1"/><line x1="146.0" y1="10.0" x2="146.0" y2="218.0" stroke="#C9CFDF" stroke-width="1"/><line x1="172.0" y1="10.0" x2="172.0" y2="218.0" stroke="#C9CFDF" stroke-width="1"/><line x1="198.0" y1="10.0" x2="198.0" y2="218.0" stroke="#C9CFDF" stroke-width="1"/><line x1="224.0" y1="10.0" x2="224.0" y2="218.0" stroke="#C9CFDF" stroke-width="1"/><line x1="250.0" y1="10.0" x2="250.0" y2="218.0" stroke="#C9CFDF" stroke-width="1"/><line x1="16.0" y1="36.0" x2="276.0" y2="36.0" stroke="#C9CFDF" stroke-width="1"/><line x1="16.0" y1="62.0" x2="276.0" y2="62.0" stroke="#C9CFDF" stroke-width="1"/><line x1="16.0" y1="88.0" x2="276.0" y2="88.0" stroke="#C9CFDF" stroke-width="1"/><line x1="16.0" y1="114.0" x2="276.0" y2="114.0" stroke="#C9CFDF" stroke-width="1"/><line x1="16.0" y1="140.0" x2="276.0" y2="140.0" stroke="#C9CFDF" stroke-width="1"/><line x1="16.0" y1="166.0" x2="276.0" y2="166.0" stroke="#C9CFDF" stroke-width="1"/><line x1="16.0" y1="192.0" x2="276.0" y2="192.0" stroke="#C9CFDF" stroke-width="1"/><line x1="16.0" y1="114.0" x2="276.0" y2="114.0" stroke="#0A0F1F" stroke-width="1.3"/><line x1="146.0" y1="10.0" x2="146.0" y2="218.0" stroke="#0A0F1F" stroke-width="1"/><path d="M16.0 114.0L16.4 112.0L16.9 109.9L17.3 107.9L17.7 105.8L18.2 103.8L18.6 101.8L19.0 99.8L19.5 97.8L19.9 95.8L20.3 93.8L20.8 91.8L21.2 89.9L21.6 88.0L22.1 86.0L22.5 84.2L22.9 82.3L23.4 80.4L23.8 78.6L24.2 76.8L24.7 75.0L25.1 73.2L25.5 71.5L26.0 69.8L26.4 68.2L26.8 66.5L27.3 64.9L27.7 63.3L28.1 61.8L28.6 60.3L29.0 58.8L29.4 57.4L29.9 56.0L30.3 54.7L30.7 53.4L31.2 52.1L31.6 50.9L32.0 49.7L32.5 48.6L32.9 47.5L33.3 46.5L33.8 45.5L34.2 44.5L34.6 43.6L35.1 42.7L35.5 41.9L35.9 41.2L36.4 40.5L36.8 39.8L37.2 39.2L37.7 38.7L38.1 38.2L38.5 37.7L39.0 37.3L39.4 37.0L39.8 36.7L40.3 36.4L40.7 36.2L41.1 36.1L41.6 36.0L42.0 36.0L42.4 36.0L42.9 36.1L43.3 36.2L43.7 36.4L44.2 36.7L44.6 37.0L45.0 37.3L45.5 37.7L45.9 38.2L46.3 38.7L46.8 39.2L47.2 39.8L47.6 40.5L48.1 41.2L48.5 41.9L48.9 42.7L49.4 43.6L49.8 44.5L50.2 45.5L50.7 46.5L51.1 47.5L51.5 48.6L52.0 49.7L52.4 50.9L52.8 52.1L53.3 53.4L53.7 54.7L54.1 56.0L54.6 57.4L55.0 58.8L55.4 60.3L55.9 61.8L56.3 63.3L56.7 64.9L57.2 66.5L57.6 68.2L58.0 69.8L58.5 71.5L58.9 73.2L59.3 75.0L59.8 76.8L60.2 78.6L60.6 80.4L61.1 82.3L61.5 84.2L61.9 86.0L62.4 88.0L62.8 89.9L63.2 91.8L63.7 93.8L64.1 95.8L64.5 97.8L65.0 99.8L65.4 101.8L65.8 103.8L66.3 105.8L66.7 107.9L67.1 109.9L67.6 112.0L68.0 114.0L68.4 116.0L68.9 118.1L69.3 120.1L69.7 122.2L70.2 124.2L70.6 126.2L71.0 128.2L71.5 130.2L71.9 132.2L72.3 134.2L72.8 136.2L73.2 138.1L73.6 140.0L74.1 142.0L74.5 143.8L74.9 145.7L75.4 147.6L75.8 149.4L76.2 151.2L76.7 153.0L77.1 154.8L77.5 156.5L78.0 158.2L78.4 159.8L78.8 161.5L79.3 163.1L79.7 164.7L80.1 166.2L80.6 167.7L81.0 169.2L81.4 170.6L81.9 172.0L82.3 173.3L82.7 174.6L83.2 175.9L83.6 177.1L84.0 178.3L84.5 179.4L84.9 180.5L85.3 181.5L85.8 182.5L86.2 183.5L86.6 184.4L87.1 185.3L87.5 186.1L87.9 186.8L88.4 187.5L88.8 188.2L89.2 188.8L89.7 189.3L90.1 189.8L90.5 190.3L91.0 190.7L91.4 191.0L91.8 191.3L92.3 191.6L92.7 191.8L93.1 191.9L93.6 192.0L94.0 192.0L94.4 192.0L94.9 191.9L95.3 191.8L95.7 191.6L96.2 191.3L96.6 191.0L97.0 190.7L97.5 190.3L97.9 189.8L98.3 189.3L98.8 188.8L99.2 188.2L99.6 187.5L100.1 186.8L100.5 186.1L100.9 185.3L101.4 184.4L101.8 183.5L102.2 182.5L102.7 181.5L103.1 180.5L103.5 179.4L104.0 178.3L104.4 177.1L104.8 175.9L105.3 174.6L105.7 173.3L106.1 172.0L106.6 170.6L107.0 169.2L107.4 167.7L107.9 166.2L108.3 164.7L108.7 163.1L109.2 161.5L109.6 159.8L110.0 158.2L110.5 156.5L110.9 154.8L111.3 153.0L111.8 151.2L112.2 149.4L112.6 147.6L113.1 145.7L113.5 143.8L113.9 142.0L114.4 140.0L114.8 138.1L115.2 136.2L115.7 134.2L116.1 132.2L116.5 130.2L117.0 128.2L117.4 126.2L117.8 124.2L118.3 122.2L118.7 120.1L119.1 118.1L119.6 116.0L120.0 114.0L120.4 112.0L120.9 109.9L121.3 107.9L121.7 105.8L122.2 103.8L122.6 101.8L123.0 99.8L123.5 97.8L123.9 95.8L124.3 93.8L124.8 91.8L125.2 89.9L125.6 88.0L126.1 86.0L126.5 84.2L126.9 82.3L127.4 80.4L127.8 78.6L128.2 76.8L128.7 75.0L129.1 73.2L129.5 71.5L130.0 69.8L130.4 68.2L130.8 66.5L131.3 64.9L131.7 63.3L132.1 61.8L132.6 60.3L133.0 58.8L133.4 57.4L133.9 56.0L134.3 54.7L134.7 53.4L135.2 52.1L135.6 50.9L136.0 49.7L136.5 48.6L136.9 47.5L137.3 46.5L137.8 45.5L138.2 44.5L138.6 43.6L139.1 42.7L139.5 41.9L139.9 41.2L140.4 40.5L140.8 39.8L141.2 39.2L141.7 38.7L142.1 38.2L142.5 37.7L143.0 37.3L143.4 37.0L143.8 36.7L144.3 36.4L144.7 36.2L145.1 36.1L145.6 36.0L146.0 36.0L146.4 36.0L146.9 36.1L147.3 36.2L147.7 36.4L148.2 36.7L148.6 37.0L149.0 37.3L149.5 37.7L149.9 38.2L150.3 38.7L150.8 39.2L151.2 39.8L151.6 40.5L152.1 41.2L152.5 41.9L152.9 42.7L153.4 43.6L153.8 44.5L154.2 45.5L154.7 46.5L155.1 47.5L155.5 48.6L156.0 49.7L156.4 50.9L156.8 52.1L157.3 53.4L157.7 54.7L158.1 56.0L158.6 57.4L159.0 58.8L159.4 60.3L159.9 61.8L160.3 63.3L160.7 64.9L161.2 66.5L161.6 68.2L162.0 69.8L162.5 71.5L162.9 73.2L163.3 75.0L163.8 76.8L164.2 78.6L164.6 80.4L165.1 82.3L165.5 84.2L165.9 86.0L166.4 88.0L166.8 89.9L167.2 91.8L167.7 93.8L168.1 95.8L168.5 97.8L169.0 99.8L169.4 101.8L169.8 103.8L170.3 105.8L170.7 107.9L171.1 109.9L171.6 112.0L172.0 114.0L172.4 116.0L172.9 118.1L173.3 120.1L173.7 122.2L174.2 124.2L174.6 126.2L175.0 128.2L175.5 130.2L175.9 132.2L176.3 134.2L176.8 136.2L177.2 138.1L177.6 140.0L178.1 142.0L178.5 143.8L178.9 145.7L179.4 147.6L179.8 149.4L180.2 151.2L180.7 153.0L181.1 154.8L181.5 156.5L182.0 158.2L182.4 159.8L182.8 161.5L183.3 163.1L183.7 164.7L184.1 166.2L184.6 167.7L185.0 169.2L185.4 170.6L185.9 172.0L186.3 173.3L186.7 174.6L187.2 175.9L187.6 177.1L188.0 178.3L188.5 179.4L188.9 180.5L189.3 181.5L189.8 182.5L190.2 183.5L190.6 184.4L191.1 185.3L191.5 186.1L191.9 186.8L192.4 187.5L192.8 188.2L193.2 188.8L193.7 189.3L194.1 189.8L194.5 190.3L195.0 190.7L195.4 191.0L195.8 191.3L196.3 191.6L196.7 191.8L197.1 191.9L197.6 192.0L198.0 192.0L198.4 192.0L198.9 191.9L199.3 191.8L199.7 191.6L200.2 191.3L200.6 191.0L201.0 190.7L201.5 190.3L201.9 189.8L202.3 189.3L202.8 188.8L203.2 188.2L203.6 187.5L204.1 186.8L204.5 186.1L204.9 185.3L205.4 184.4L205.8 183.5L206.2 182.5L206.7 181.5L207.1 180.5L207.5 179.4L208.0 178.3L208.4 177.1L208.8 175.9L209.3 174.6L209.7 173.3L210.1 172.0L210.6 170.6L211.0 169.2L211.4 167.7L211.9 166.2L212.3 164.7L212.7 163.1L213.2 161.5L213.6 159.8L214.0 158.2L214.5 156.5L214.9 154.8L215.3 153.0L215.8 151.2L216.2 149.4L216.6 147.6L217.1 145.7L217.5 143.8L217.9 142.0L218.4 140.0L218.8 138.1L219.2 136.2L219.7 134.2L220.1 132.2L220.5 130.2L221.0 128.2L221.4 126.2L221.8 124.2L222.3 122.2L222.7 120.1L223.1 118.1L223.6 116.0L224.0 114.0L224.4 112.0L224.9 109.9L225.3 107.9L225.7 105.8L226.2 103.8L226.6 101.8L227.0 99.8L227.5 97.8L227.9 95.8L228.3 93.8L228.8 91.8L229.2 89.9L229.6 88.0L230.1 86.0L230.5 84.2L230.9 82.3L231.4 80.4L231.8 78.6L232.2 76.8L232.7 75.0L233.1 73.2L233.5 71.5L234.0 69.8L234.4 68.2L234.8 66.5L235.3 64.9L235.7 63.3L236.1 61.8L236.6 60.3L237.0 58.8L237.4 57.4L237.9 56.0L238.3 54.7L238.7 53.4L239.2 52.1L239.6 50.9L240.0 49.7L240.5 48.6L240.9 47.5L241.3 46.5L241.8 45.5L242.2 44.5L242.6 43.6L243.1 42.7L243.5 41.9L243.9 41.2L244.4 40.5L244.8 39.8L245.2 39.2L245.7 38.7L246.1 38.2L246.5 37.7L247.0 37.3L247.4 37.0L247.8 36.7L248.3 36.4L248.7 36.2L249.1 36.1L249.6 36.0L250.0 36.0L250.4 36.0L250.9 36.1L251.3 36.2L251.7 36.4L252.2 36.7L252.6 37.0L253.0 37.3L253.5 37.7L253.9 38.2L254.3 38.7L254.8 39.2L255.2 39.8L255.6 40.5L256.1 41.2L256.5 41.9L256.9 42.7L257.4 43.6L257.8 44.5L258.2 45.5L258.7 46.5L259.1 47.5L259.5 48.6L260.0 49.7L260.4 50.9L260.8 52.1L261.3 53.4L261.7 54.7L262.1 56.0L262.6 57.4L263.0 58.8L263.4 60.3L263.9 61.8L264.3 63.3L264.7 64.9L265.2 66.5L265.6 68.2L266.0 69.8L266.5 71.5L266.9 73.2L267.3 75.0L267.8 76.8L268.2 78.6L268.6 80.4L269.1 82.3L269.5 84.2L269.9 86.0L270.4 88.0L270.8 89.9L271.2 91.8L271.7 93.8L272.1 95.8L272.5 97.8L273.0 99.8L273.4 101.8L273.8 103.8L274.3 105.8L274.7 107.9L275.1 109.9L275.6 112.0L276.0 114.0" fill="none" stroke="#2F5BFF" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


1. Déterminer la période du son.
2. Calculer sa fréquence.
3. Calculer sa longueur d’onde dans l’air.
4. Le son vient d’un haut-parleur que l’on éloigne. Qu’est-ce qui change : la période ou l’amplitude ?

::: corrige
1. La période occupe $4$ divisions : $T = 4 \times 0{,}50 = 2{,}0$ ms.
2. $f = \dfrac{1}{2{,}0 \times 10^{-3}} = 500$ Hz.
3. $\lambda = 340 \times 2{,}0 \times 10^{-3} = 0{,}68$ m.
4. L’amplitude : elle diminue. La période est fixée par la source.
:::

### Niveau 3 · Mesurer

#### Exercice Mesurer une longueur d’onde {Échauffement}
Un émetteur envoie des ultrasons de fréquence $40{,}0$ kHz vers deux récepteurs placés côte à côte. Les deux signaux coïncident. On éloigne lentement un récepteur : les signaux se décalent, puis coïncident de nouveau. À la dixième nouvelle coïncidence (sans compter celle du départ), le récepteur a reculé de $8{,}5$ cm.
1. Que vaut la distance entre deux coïncidences successives ?
2. Calculer la longueur d’onde.
3. Pourquoi mesure-t-on dix longueurs d’onde plutôt qu’une seule ?
4. En déduire la célérité des ultrasons dans l’air.

::: corrige
1. Une longueur d’onde.
2. $\lambda = \dfrac{8{,}5}{10} = 0{,}85$ cm.
3. L’incertitude de lecture est divisée par $10$ : la mesure est plus précise.
4. $c = \lambda \times f = 0{,}85 \times 10^{-2} \times 40{,}0 \times 10^{3} = 340$ m·s⁻¹.
:::

#### Exercice Le sonar
Un bateau envoie un ultrason vers le fond de la mer. L’écho revient $0{,}24$ s plus tard. La fréquence est de $50$ kHz.
1. Calculer la profondeur.
2. Calculer la longueur d’onde de l’ultrason dans l’eau.
3. Un banc de poissons passe à $60$ m sous le bateau. Calculer la durée mise par l’écho pour revenir.

::: corrige
1. L’onde fait l’aller-retour : $d = \dfrac{1{,}50 \times 10^{3} \times 0{,}24}{2} = 180$ m.
2. $\lambda = \dfrac{1{,}50 \times 10^{3}}{50 \times 10^{3}} = 0{,}030$ m, soit $3{,}0$ cm.
3. $\dfrac{2 \times 60}{1{,}50 \times 10^{3}} = 0{,}080$ s.
:::

#### Exercice Compléter un programme {Algorithmique}
Ce programme représente la hauteur d’un point de l’eau en fonction du temps.
```
import matplotlib.pyplot as plt
from math import sin, pi
A = 3.0
T = 0.20
t = [0.001 * i for i in range(601)]
y = [A * sin(2 * pi * ti / T) for ti in t]
plt.plot(t, y)
plt.show()
```
1. Quelle est la période du signal ? Sa fréquence ?
2. Quelle durée totale est représentée ? Combien de périodes voit-on ?
3. Quelle ligne faut-il modifier pour doubler l’amplitude ?
4. Que devient la courbe si on écrit `T = 0.10` ?

::: corrige
1. $T = 0{,}20$ s et $f = \dfrac{1}{0{,}20} = 5{,}0$ Hz.
2. De $0$ à $0{,}600$ s : on voit $\dfrac{0{,}600}{0{,}20} = 3$ périodes.
3. `A = 3.0`, que l’on remplace par `A = 6.0`.
4. Les oscillations sont deux fois plus serrées : on voit $6$ périodes. L’amplitude ne change pas.
:::

### Niveau 4 · Problèmes

#### Exercice Localiser un séisme
Lors d’un séisme, deux types d’ondes partent du foyer au même instant. Les ondes P se propagent à $6{,}0$ km·s⁻¹, les ondes S à $3{,}5$ km·s⁻¹. Une station reçoit les ondes S $25$ s après les ondes P.
1. Exprimer les durées de propagation $t_{P}$ et $t_{S}$ en fonction de la distance $d$.
2. Montrer que $d = \dfrac{25}{\dfrac{1}{3{,}5} - \dfrac{1}{6{,}0}}$ (en km).
3. Calculer $d$.
4. Combien de stations faut-il au minimum pour localiser l’épicentre sur une carte ? Expliquer.

::: corrige
1. $t_{P} = \dfrac{d}{6{,}0}$ et $t_{S} = \dfrac{d}{3{,}5}$ ($d$ en km, $t$ en s).
2. $t_{S} - t_{P} = 25$, donc $d \times \left(\dfrac{1}{3{,}5} - \dfrac{1}{6{,}0}\right) = 25$, d’où la relation.
3. $d = 210$ km.
4. Trois : chaque station donne un cercle sur lequel se trouve l’épicentre ; deux cercles se coupent en deux points, le troisième permet de choisir.
:::

#### Exercice La houle et le tsunami
En eau peu profonde, la célérité des vagues est $c = \sqrt{g \times h}$, où $h$ est la profondeur de l’eau et $g = 9{,}81$ N·kg⁻¹. On admet qu’un tsunami suit cette relation, même en plein océan, car sa longueur d’onde est immense.
1. Calculer la célérité d’un tsunami dans un océan de $4\,000$ m de profondeur, en m·s⁻¹ puis en km·h⁻¹.
2. Sa période est de $20$ min. Calculer sa longueur d’onde.
3. Près de la côte, la profondeur est de $10$ m. Calculer la nouvelle célérité, puis la nouvelle longueur d’onde.
4. Quelle grandeur n’a pas changé ? Pourquoi ?

::: corrige
1. $c = \sqrt{9{,}81 \times 4\,000} \approx 198$ m·s⁻¹, soit environ $713$ km·h⁻¹.
2. $\lambda = 198 \times 1\,200 \approx 2{,}4 \times 10^{5}$ m, soit environ $240$ km.
3. $c = \sqrt{9{,}81 \times 10} \approx 9{,}9$ m·s⁻¹ et $\lambda = 9{,}9 \times 1\,200 \approx 1{,}2 \times 10^{4}$ m, soit environ $12$ km.
4. La période : elle est fixée par la source.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Un vibreur frappe la surface de l’eau d’une cuve $20$ fois par seconde. On mesure une distance de $9{,}0$ cm entre la première et la septième crête.
1. Définir une onde mécanique progressive.
2. Quelle est la fréquence de l’onde ? Sa période ?
3. Définir la longueur d’onde et la calculer.
4. Calculer la célérité de l’onde.
5. On règle le vibreur sur $30$ Hz. On suppose que la célérité ne change pas. Calculer la nouvelle longueur d’onde.

::: corrige
1. C’est la propagation d’une perturbation dans un milieu matériel, sans transport de matière.
2. $f = 20$ Hz et $T = \dfrac{1}{20} = 0{,}050$ s.
3. C’est la plus petite distance entre deux points dans le même état (deux crêtes voisines). De la première à la septième crête, il y a $6$ longueurs d’onde : $\lambda = \dfrac{9{,}0}{6} = 1{,}5$ cm.
4. $c = \lambda \times f = 0{,}015 \times 20 = 0{,}30$ m·s⁻¹.
5. $\lambda = \dfrac{0{,}30}{30} = 0{,}010$ m, soit $1{,}0$ cm.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Deux micros A et B sont distants de $1{,}70$ m. On claque des mains près de A, sur la droite (AB), du côté de A. Le signal arrive en B $5{,}0$ ms après son arrivée en A.
1. Calculer la célérité du son.
2. Un diapason émet maintenant un son sinusoïdal. Sa période est $2{,}5$ ms. Calculer sa fréquence et sa longueur d’onde.
3. À quelle distance minimale l’un de l’autre faut-il placer les deux micros pour que leurs signaux soient identiques (hors distance nulle) ?
4. On refait la mesure de la question 1 dans l’eau. Le retard est-il plus grand ou plus petit ? Le calculer.

::: corrige
1. $c = \dfrac{1{,}70}{5{,}0 \times 10^{-3}} = 340$ m·s⁻¹.
2. $f = \dfrac{1}{2{,}5 \times 10^{-3}} = 400$ Hz et $\lambda = 340 \times 2{,}5 \times 10^{-3} = 0{,}85$ m.
3. À une longueur d’onde : $85$ cm.
4. Plus petit, car le son est plus rapide dans l’eau : $\dfrac{1{,}70}{1{,}50 \times 10^{3}} \approx 1{,}1 \times 10^{-3}$ s, soit environ $1{,}1$ ms.
:::

#### Exercice Défi : localiser un bruit {Approfondissement}
Deux micros A et B sont placés aux extrémités d’un tuyau d’acier de $300$ m. Un choc se produit quelque part sur le tuyau, à la distance $x$ de A. La célérité du son dans l’acier est $5{,}0 \times 10^{3}$ m·s⁻¹. Le signal arrive en A $0{,}020$ s avant d’arriver en B.
1. Le choc est-il plus près de A ou de B ?
2. Exprimer les durées de propagation vers A et vers B en fonction de $x$.
3. Écrire l’équation vérifiée par $x$ et la résoudre.
4. Quel retard mesurerait-on si le choc avait lieu au milieu du tuyau ?
5. Quel est le plus grand retard possible ?

::: corrige
1. Plus près de A : le signal y arrive en premier.
2. $t_{A} = \dfrac{x}{5{,}0 \times 10^{3}}$ et $t_{B} = \dfrac{300 - x}{5{,}0 \times 10^{3}}$.
3. $\dfrac{300 - x}{5{,}0 \times 10^{3}} - \dfrac{x}{5{,}0 \times 10^{3}} = 0{,}020$, donc $300 - 2x = 100$ et $x = 100$ m.
4. Un retard nul : les deux distances sont égales.
5. Quand le choc a lieu à une extrémité : $\dfrac{300}{5{,}0 \times 10^{3}} = 0{,}060$ s.
:::
