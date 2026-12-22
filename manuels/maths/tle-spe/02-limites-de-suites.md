---
titre: Limites de suites
niveau: Terminale spécialité
matiere: maths
numero: 2
objectifs: Déterminer la limite d’une suite | Lever une forme indéterminée | Utiliser les théorèmes de comparaison | Démontrer qu’une suite converge
---

## Le cours

### 1. Limite finie, limite infinie

::: def Limite infinie
La suite $(u_n)$ **tend vers $+\infty$** si tout intervalle de la forme $[A \,;\, +\infty[$ contient tous les termes $u_n$ à partir d’un certain rang. On note $\displaystyle\lim_{n \to +\infty} u_n = +\infty$.

La suite $(u_n)$ tend vers $-\infty$ si tout intervalle de la forme $]-\infty \,;\, A]$ contient tous les termes $u_n$ à partir d’un certain rang.
:::

::: def Limite finie
La suite $(u_n)$ **converge** vers le réel $\ell$ si tout intervalle ouvert contenant $\ell$ contient tous les termes $u_n$ à partir d’un certain rang. On note $\displaystyle\lim_{n \to +\infty} u_n = \ell$.
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 342 146" width="237" height="101" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="60.0" y1="12.0" x2="60.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="82.0" y1="12.0" x2="82.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="104.0" y1="12.0" x2="104.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="126.0" y1="12.0" x2="126.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="148.0" y1="12.0" x2="148.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="170.0" y1="12.0" x2="170.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="192.0" y1="12.0" x2="192.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="214.0" y1="12.0" x2="214.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="236.0" y1="12.0" x2="236.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="258.0" y1="12.0" x2="258.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="280.0" y1="12.0" x2="280.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="302.0" y1="12.0" x2="302.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="324.0" y1="12.0" x2="324.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="122.0" x2="324.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="100.0" x2="324.0" y2="100.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="78.0" x2="324.0" y2="78.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="56.0" x2="324.0" y2="56.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="34.0" x2="324.0" y2="34.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="324.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="122.0" x2="333.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="122.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M328.0 118.0L334.0 122.0L328.0 126.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="38.0" y1="34.0" x2="324.0" y2="34.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="82.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="126.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="148.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="170.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="192.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="214.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="236.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">9</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="258.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">10</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="280.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">11</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="302.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">12</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="324.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">13</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="104.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="82.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="60.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="38.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><circle cx="38.0" cy="100.0" r="3.4" fill="#0A0F1F"/><circle cx="60.0" cy="81.5" r="3.4" fill="#0A0F1F"/><circle cx="82.0" cy="68.2" r="3.4" fill="#0A0F1F"/><circle cx="104.0" cy="58.6" r="3.4" fill="#0A0F1F"/><circle cx="126.0" cy="51.7" r="3.4" fill="#0A0F1F"/><circle cx="148.0" cy="46.8" r="3.4" fill="#0A0F1F"/><circle cx="170.0" cy="43.2" r="3.4" fill="#0A0F1F"/><circle cx="192.0" cy="40.6" r="3.4" fill="#0A0F1F"/><circle cx="214.0" cy="38.8" r="3.4" fill="#0A0F1F"/><circle cx="236.0" cy="37.4" r="3.4" fill="#0A0F1F"/><circle cx="258.0" cy="36.5" r="3.4" fill="#0A0F1F"/><circle cx="280.0" cy="35.8" r="3.4" fill="#0A0F1F"/><circle cx="302.0" cy="35.3" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="60.0" y="28.1" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">ℓ</text></svg><figcaption>Converge vers ℓ</figcaption></figure><figure class="fig"><svg viewBox="0 0 188 146" width="130" height="101" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="60.0" y1="12.0" x2="60.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="82.0" y1="12.0" x2="82.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="104.0" y1="12.0" x2="104.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="126.0" y1="12.0" x2="126.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="148.0" y1="12.0" x2="148.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="170.0" y1="12.0" x2="170.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="122.0" x2="170.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="100.0" x2="170.0" y2="100.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="78.0" x2="170.0" y2="78.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="56.0" x2="170.0" y2="56.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="34.0" x2="170.0" y2="34.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="170.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="122.0" x2="179.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="122.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M174.0 118.0L180.0 122.0L174.0 126.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="82.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="126.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="148.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="170.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="104.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="82.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="60.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="38.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><circle cx="38.0" cy="122.0" r="3.4" fill="#0A0F1F"/><circle cx="60.0" cy="116.5" r="3.4" fill="#0A0F1F"/><circle cx="82.0" cy="100.0" r="3.4" fill="#0A0F1F"/><circle cx="104.0" cy="72.5" r="3.4" fill="#0A0F1F"/><circle cx="126.0" cy="34.0" r="3.4" fill="#0A0F1F"/></svg><figcaption>Tend vers l’infini</figcaption></figure><figure class="fig"><svg viewBox="0 0 276 146" width="191" height="101" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="60.0" y1="12.0" x2="60.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="82.0" y1="12.0" x2="82.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="104.0" y1="12.0" x2="104.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="126.0" y1="12.0" x2="126.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="148.0" y1="12.0" x2="148.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="170.0" y1="12.0" x2="170.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="192.0" y1="12.0" x2="192.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="214.0" y1="12.0" x2="214.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="236.0" y1="12.0" x2="236.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="258.0" y1="12.0" x2="258.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="122.0" x2="258.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="100.0" x2="258.0" y2="100.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="78.0" x2="258.0" y2="78.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="56.0" x2="258.0" y2="56.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="34.0" x2="258.0" y2="34.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="258.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="122.0" x2="267.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="122.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M262.0 118.0L268.0 122.0L262.0 126.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="82.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="126.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="148.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="170.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="192.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="214.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="236.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">9</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="258.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">10</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="104.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="82.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="60.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="38.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><circle cx="38.0" cy="34.0" r="3.4" fill="#0A0F1F"/><circle cx="60.0" cy="100.0" r="3.4" fill="#0A0F1F"/><circle cx="82.0" cy="34.0" r="3.4" fill="#0A0F1F"/><circle cx="104.0" cy="100.0" r="3.4" fill="#0A0F1F"/><circle cx="126.0" cy="34.0" r="3.4" fill="#0A0F1F"/><circle cx="148.0" cy="100.0" r="3.4" fill="#0A0F1F"/><circle cx="170.0" cy="34.0" r="3.4" fill="#0A0F1F"/><circle cx="192.0" cy="100.0" r="3.4" fill="#0A0F1F"/><circle cx="214.0" cy="34.0" r="3.4" fill="#0A0F1F"/><circle cx="236.0" cy="100.0" r="3.4" fill="#0A0F1F"/></svg><figcaption>N’a pas de limite</figcaption></figure></div>


::: attention
Une suite **diverge** quand elle ne converge pas. Elle peut alors tendre vers $+\infty$, tendre vers $-\infty$ ou n’avoir aucune limite, comme la suite $((-1)^n)$.
:::

::: prop Limites de référence
- $\displaystyle\lim_{n \to +\infty} n = +\infty$, $\displaystyle\lim_{n \to +\infty} n^2 = +\infty$, $\displaystyle\lim_{n \to +\infty} \sqrt{n} = +\infty$
- $\displaystyle\lim_{n \to +\infty} \frac{1}{n} = 0$, $\displaystyle\lim_{n \to +\infty} \frac{1}{n^2} = 0$, $\displaystyle\lim_{n \to +\infty} \frac{1}{\sqrt{n}} = 0$
:::

### 2. Opérations sur les limites

::: prop
$\ell$ et $\ell'$ sont des réels. FI signifie « forme indéterminée » : on ne peut pas conclure directement.

**Somme**

| $\lim u_n$ | $\ell$ | $\ell$ | $\ell$ | $+\infty$ | $-\infty$ | $+\infty$ |
|---|---|---|---|---|---|---|
| $\lim v_n$ | $\ell'$ | $+\infty$ | $-\infty$ | $+\infty$ | $-\infty$ | $-\infty$ |
| $\lim (u_n + v_n)$ | $\ell + \ell'$ | $+\infty$ | $-\infty$ | $+\infty$ | $-\infty$ | **FI** |

**Produit**

| $\lim u_n$ | $\ell$ | $\ell \neq 0$ | $\pm\infty$ | $0$ |
|---|---|---|---|---|
| $\lim v_n$ | $\ell'$ | $\pm\infty$ | $\pm\infty$ | $\pm\infty$ |
| $\lim (u_n v_n)$ | $\ell\ell'$ | $\pm\infty$ (signes) | $\pm\infty$ (signes) | **FI** |

**Quotient**

| $\lim u_n$ | $\ell$ | $\ell$ | $\ell \neq 0$ | $\pm\infty$ | $\pm\infty$ | $0$ |
|---|---|---|---|---|---|---|
| $\lim v_n$ | $\ell' \neq 0$ | $\pm\infty$ | $0$, signe constant | $\ell'$, signe constant | $\pm\infty$ | $0$ |
| $\lim \dfrac{u_n}{v_n}$ | $\dfrac{\ell}{\ell'}$ | $0$ | $\pm\infty$ (signes) | $\pm\infty$ (signes) | **FI** | **FI** |
:::

« Signes » veut dire que l’on applique la règle des signes. Il y a donc quatre formes indéterminées, que l’on retient ainsi : « $\infty - \infty$ », « $0 \times \infty$ », « $\dfrac{\infty}{\infty}$ » et « $\dfrac{0}{0}$ ».

::: methode Lever une forme indéterminée
On factorise par le **terme prépondérant**, c’est-à-dire celui qui l’emporte quand $n$ est très grand.
- $u_n = n^2 - 5n + 1 = n^2\left(1 - \dfrac{5}{n} + \dfrac{1}{n^2}\right)$. La parenthèse tend vers $1$ et $n^2$ tend vers $+\infty$, donc $\displaystyle\lim_{n \to +\infty} u_n = +\infty$.
- $v_n = \dfrac{3n + 2}{4n - 1} = \dfrac{n\left(3 + \frac{2}{n}\right)}{n\left(4 - \frac{1}{n}\right)} = \dfrac{3 + \frac{2}{n}}{4 - \frac{1}{n}}$, donc $\displaystyle\lim_{n \to +\infty} v_n = \dfrac{3}{4}$.
:::

### 3. Limites et comparaison

::: thm Comparaison
On suppose que, à partir d’un certain rang, $u_n \leqslant v_n$.
- Si $\displaystyle\lim_{n \to +\infty} u_n = +\infty$, alors $\displaystyle\lim_{n \to +\infty} v_n = +\infty$.
- Si $\displaystyle\lim_{n \to +\infty} v_n = -\infty$, alors $\displaystyle\lim_{n \to +\infty} u_n = -\infty$.
:::

::: exemple Démonstration du premier point
Soit $A$ un réel. Comme $(u_n)$ tend vers $+\infty$, $u_n \geqslant A$ à partir d’un certain rang. À partir d’un certain rang, on a aussi $v_n \geqslant u_n$. Donc, à partir du plus grand de ces deux rangs, $v_n \geqslant A$. C’est vrai pour tout réel $A$ : $(v_n)$ tend vers $+\infty$.
:::

::: thm Encadrement, dit « des gendarmes »
Si, à partir d’un certain rang, $u_n \leqslant v_n \leqslant w_n$, et si $(u_n)$ et $(w_n)$ convergent vers le **même** réel $\ell$, alors $(v_n)$ converge vers $\ell$.
:::

::: exemple
Pour tout entier $n \geqslant 1$, $-1 \leqslant \cos(n) \leqslant 1$, donc $-\dfrac{1}{n} \leqslant \dfrac{\cos(n)}{n} \leqslant \dfrac{1}{n}$. Or $\displaystyle\lim_{n \to +\infty} -\frac{1}{n} = \lim_{n \to +\infty} \frac{1}{n} = 0$. D’après le théorème des gendarmes, $\displaystyle\lim_{n \to +\infty} \frac{\cos(n)}{n} = 0$.
:::

### 4. Limite d’une suite géométrique

::: prop
$q$ est un réel.

| | $q \leqslant -1$ | $-1 < q < 1$ | $q = 1$ | $q > 1$ |
|---|---|---|---|---|
| $\displaystyle\lim_{n \to +\infty} q^n$ | pas de limite | $0$ | $1$ | $+\infty$ |
:::

::: exemple Démonstration du cas $q > 1$
On pose $q = 1 + a$, avec $a > 0$. D’après l’inégalité de Bernoulli (chapitre 1), pour tout entier naturel $n$, $q^n = (1 + a)^n \geqslant 1 + na$. Or $a > 0$, donc $\displaystyle\lim_{n \to +\infty} (1 + na) = +\infty$. Par comparaison, $\displaystyle\lim_{n \to +\infty} q^n = +\infty$.
:::

::: methode Comparer des puissances
$u_n = 5^n - 3^n$ est une forme indéterminée « $\infty - \infty$ ». On factorise par la plus grande puissance :

$u_n = 5^n\left(1 - \dfrac{3^n}{5^n}\right) = 5^n\left(1 - \left(\dfrac{3}{5}\right)^n\right)$

Or $-1 < \dfrac{3}{5} < 1$, donc la parenthèse tend vers $1$, et $\displaystyle\lim_{n \to +\infty} u_n = +\infty$.
:::

### 5. Suites monotones

::: def Suite majorée, minorée, bornée
$(u_n)$ est **majorée** s’il existe un réel $M$ tel que, pour tout $n$, $u_n \leqslant M$. Elle est **minorée** s’il existe un réel $m$ tel que, pour tout $n$, $u_n \geqslant m$. Elle est **bornée** si elle est majorée et minorée.
:::

::: thm Convergence des suites monotones (admis)
- Toute suite **croissante et majorée** converge.
- Toute suite **décroissante et minorée** converge.
:::

::: attention
- Ce théorème dit qu’une limite existe, mais il ne donne pas sa valeur. Une suite croissante majorée par $5$ ne tend pas forcément vers $5$ : on sait seulement que sa limite est inférieure ou égale à $5$.
- Une suite strictement positive et décroissante converge, mais pas forcément vers $0$ : par exemple, $u_n = 1 + \dfrac{1}{n}$ converge vers $1$.
:::

::: thm
Toute suite **croissante et non majorée** tend vers $+\infty$. Toute suite décroissante et non minorée tend vers $-\infty$.
:::

::: exemple Démonstration du premier cas
Soit $A$ un réel. $(u_n)$ n’est pas majorée, donc $A$ n’est pas un majorant : il existe un rang $p$ tel que $u_p > A$. Comme $(u_n)$ est croissante, pour tout entier $n \geqslant p$, $u_n \geqslant u_p > A$. L’intervalle $[A \,;\, +\infty[$ contient donc tous les termes à partir du rang $p$. C’est vrai pour tout réel $A$ : $(u_n)$ tend vers $+\infty$.
:::

## Exercices

### Niveau 1 · Calculer des limites

#### Exercice Conjecturer {Échauffement}
Pour chaque suite, dire si elle semble converger, tendre vers $+\infty$ ou $-\infty$, ou n’avoir aucune limite.
1. $u_n = 3 - 2n$
2. $u_n = 7 + \dfrac{1}{n}$, pour $n \geqslant 1$
3. $u_n = (-1)^n \times 4$
4. $u_n = n^2 + 10$
5. $u_n = \dfrac{(-1)^n}{n}$, pour $n \geqslant 1$

::: corrige
1. Elle tend vers $-\infty$.
2. Elle converge vers $7$.
3. Elle n’a pas de limite : elle vaut alternativement $4$ et $-4$.
4. Elle tend vers $+\infty$.
5. Elle converge vers $0$.
:::

#### Exercice À partir de quel rang ? {Échauffement}
1. $u_n = 3n - 5$. À partir de quel rang a-t-on $u_n \geqslant 1\,000$ ?
2. $v_n = n^2$. À partir de quel rang a-t-on $v_n \geqslant 10^6$ ?
3. $w_n = 2 + \dfrac{1}{n}$, pour $n \geqslant 1$. À partir de quel rang $w_n$ appartient-il à l’intervalle $]1{,}99 \,;\, 2{,}01[$ ?
4. $A$ est un réel positif. À partir de quelle valeur de $n$ est-on sûr que $\sqrt{n} \geqslant A$ ? Quelle limite cela permet-il de justifier ?

::: corrige
1. $3n \geqslant 1\,005$, donc $n \geqslant 335$ : à partir du rang $335$.
2. $n^2 \geqslant 10^6$, donc $n \geqslant 1\,000$ : à partir du rang $1\,000$.
3. $w_n > 2 > 1{,}99$ est toujours vrai. $\dfrac{1}{n} < 0{,}01$ équivaut à $n > 100$ : à partir du rang $101$.
4. $\sqrt{n} \geqslant A$ équivaut à $n \geqslant A^2$. Tout intervalle $[A \,;\, +\infty[$ contient donc tous les termes à partir d’un certain rang : $\displaystyle\lim_{n \to +\infty} \sqrt{n} = +\infty$.
:::

#### Exercice Opérations {Échauffement}
Déterminer la limite de chaque suite, définie pour $n \geqslant 1$.
1. $u_n = n^2 + 3n$
2. $u_n = 5 - \dfrac{2}{n}$
3. $u_n = -4\sqrt{n}$
4. $u_n = \left(3 + \dfrac{1}{n}\right)(1 - n)$
5. $u_n = \dfrac{6}{n^2 + 1}$
6. $u_n = \dfrac{n + 1}{2 + \frac{1}{n}}$

::: corrige
1. $+\infty$, comme somme de deux suites qui tendent vers $+\infty$.
2. $5$
3. $-\infty$
4. Le premier facteur tend vers $3$ et le second vers $-\infty$ : la limite est $-\infty$.
5. $0$, car le dénominateur tend vers $+\infty$.
6. Le numérateur tend vers $+\infty$ et le dénominateur vers $2$ : la limite est $+\infty$.
:::

#### Exercice Formes indéterminées
Lever l’indétermination, puis donner la limite.
1. $u_n = n^2 - 8n$
2. $u_n = -2n^3 + n^2 + 7$
3. $u_n = \dfrac{5n - 1}{2n + 3}$
4. $u_n = \dfrac{n^2 + 1}{3n + 4}$
5. $u_n = \dfrac{4n + 9}{n^2 + n + 1}$
6. $u_n = \dfrac{2n^2 - 3n}{5n^2 + 1}$

::: corrige
1. $u_n = n^2\left(1 - \dfrac{8}{n}\right)$ : la limite est $+\infty$.
2. $u_n = n^3\left(-2 + \dfrac{1}{n} + \dfrac{7}{n^3}\right)$ : la limite est $-\infty$.
3. $u_n = \dfrac{5 - \frac{1}{n}}{2 + \frac{3}{n}}$ : la limite est $\dfrac{5}{2}$.
4. $u_n = n \times \dfrac{1 + \frac{1}{n^2}}{3 + \frac{4}{n}}$ : la limite est $+\infty$.
5. $u_n = \dfrac{1}{n} \times \dfrac{4 + \frac{9}{n}}{1 + \frac{1}{n} + \frac{1}{n^2}}$ : la limite est $0$.
6. $u_n = \dfrac{2 - \frac{3}{n}}{5 + \frac{1}{n^2}}$ : la limite est $\dfrac{2}{5}$.
:::

### Niveau 2 · Comparer, suites géométriques

#### Exercice Suites géométriques {Échauffement}
Déterminer la limite, si elle existe.
1. $u_n = 1{,}05^n$
2. $u_n = 8 \times 0{,}3^n$
3. $u_n = 6 - 2 \times \left(\dfrac{4}{5}\right)^n$
4. $u_n = -3 \times 2^n$
5. $u_n = (-2)^n$
6. $u_n = \dfrac{7}{3^n}$

::: corrige
1. $1{,}05 > 1$ : la limite est $+\infty$.
2. $-1 < 0{,}3 < 1$ : la limite est $0$.
3. $-1 < \dfrac{4}{5} < 1$ : la limite est $6$.
4. $2 > 1$ et $-3 < 0$ : la limite est $-\infty$.
5. $-2 \leqslant -1$ : la suite n’a pas de limite.
6. $u_n = 7 \times \left(\dfrac{1}{3}\right)^n$ : la limite est $0$.
:::

#### Exercice Comparer des puissances
Déterminer la limite de chaque suite.
1. $u_n = 4^n - 7^n$
2. $u_n = \dfrac{3^n + 1}{3^n - 2}$
3. $u_n = \dfrac{2^n + 5^n}{6^n}$
4. $u_n = \dfrac{2^{n+1} + 3^n}{3^{n+1}}$

::: corrige
1. $u_n = 7^n\left(\left(\dfrac{4}{7}\right)^n - 1\right)$ : la parenthèse tend vers $-1$, donc la limite est $-\infty$.
2. $u_n = \dfrac{1 + \frac{1}{3^n}}{1 - \frac{2}{3^n}}$ : la limite est $1$.
3. $u_n = \left(\dfrac{1}{3}\right)^n + \left(\dfrac{5}{6}\right)^n$ : la limite est $0$.
4. $u_n = \dfrac{2}{3} \times \left(\dfrac{2}{3}\right)^n + \dfrac{1}{3}$ : la limite est $\dfrac{1}{3}$.
:::

#### Exercice Comparaison et gendarmes
Déterminer la limite de chaque suite, définie pour $n \geqslant 1$, à l’aide d’un encadrement, d’une minoration ou d’une majoration.
1. $u_n = 5 + \dfrac{\sin(n)}{n}$
2. $u_n = n + (-1)^n$
3. $u_n = \dfrac{(-1)^n}{n^2}$
4. $u_n = -n^2 + 3\cos(n)$
5. $u_n = \dfrac{n + \cos(n)}{n + 2}$

::: corrige
1. $5 - \dfrac{1}{n} \leqslant u_n \leqslant 5 + \dfrac{1}{n}$. D’après le théorème des gendarmes, la limite est $5$.
2. $u_n \geqslant n - 1$, et $n - 1$ tend vers $+\infty$. Par comparaison, la limite est $+\infty$.
3. $-\dfrac{1}{n^2} \leqslant u_n \leqslant \dfrac{1}{n^2}$. D’après le théorème des gendarmes, la limite est $0$.
4. $u_n \leqslant -n^2 + 3$, qui tend vers $-\infty$. Par comparaison, la limite est $-\infty$.
5. $\dfrac{n - 1}{n + 2} \leqslant u_n \leqslant \dfrac{n + 1}{n + 2}$. Les deux quotients tendent vers $1$. D’après le théorème des gendarmes, la limite est $1$.
:::

#### Exercice Sommes géométriques
1. $S_n = 1 + \dfrac{1}{2} + \dfrac{1}{4} + \dots + \dfrac{1}{2^n}$. Exprimer $S_n$ en fonction de $n$, puis déterminer sa limite.
2. $T_n = 1 + 3 + 9 + \dots + 3^n$. Exprimer $T_n$ en fonction de $n$, puis déterminer sa limite.
3. On pose $a_1 = 0{,}9$, $a_2 = 0{,}99$, $a_3 = 0{,}999$, etc. Exprimer $a_n$ en fonction de $n$. Quelle est la limite de la suite $(a_n)$ ?

::: corrige
1. $S_n = \dfrac{1 - \left(\frac{1}{2}\right)^{n+1}}{1 - \frac{1}{2}} = 2 - \left(\dfrac{1}{2}\right)^n$. La limite est $2$.
2. $T_n = \dfrac{3^{n+1} - 1}{3 - 1} = \dfrac{3^{n+1} - 1}{2}$. La limite est $+\infty$.
3. $a_n = 1 - 0{,}1^n$. La limite est $1$.
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse, par une propriété du cours ou par un contre-exemple.
1. Toute suite croissante tend vers $+\infty$.
2. Toute suite convergente est monotone.
3. Si $(u_n)$ est positive et décroissante, alors elle converge.
4. Une suite qui diverge tend vers $+\infty$ ou vers $-\infty$.
5. Si $u_n \leqslant v_n$ pour tout $n$ et si $(v_n)$ tend vers $+\infty$, alors $(u_n)$ tend vers $+\infty$.
6. Si $(u_n)$ tend vers $0$ et $(v_n)$ tend vers $+\infty$, alors $(u_nv_n)$ tend vers $0$.

::: corrige
1. Faux : $u_n = 1 - \dfrac{1}{n}$, pour $n \geqslant 1$, est croissante et converge vers $1$.
2. Faux : $u_n = \dfrac{(-1)^n}{n}$ converge vers $0$, mais n’est pas monotone.
3. Vrai : elle est décroissante et minorée par $0$.
4. Faux : la suite $((-1)^n)$ diverge et n’a aucune limite.
5. Faux : $u_n = 0$ et $v_n = n$. La majoration ne suffit pas.
6. Faux : $u_n = \dfrac{1}{n}$ et $v_n = n^2$ donnent $u_nv_n = n$, qui tend vers $+\infty$. C’est une forme indéterminée.
:::

### Niveau 3 · Démontrer une convergence

#### Exercice Croissante et majorée
$(u_n)$ est définie par $u_0 = 1$ et, pour tout entier naturel $n$, $u_{n+1} = 0{,}4u_n + 3$.
1. Démontrer par récurrence que, pour tout entier naturel $n$, $u_n \leqslant u_{n+1} \leqslant 5$.
2. En déduire que $(u_n)$ converge.
3. On pose $v_n = u_n - 5$. Démontrer que $(v_n)$ est géométrique, exprimer $u_n$ en fonction de $n$ et déterminer la limite de $(u_n)$.

::: corrige
1. **Initialisation** : $u_1 = 3{,}4$ et $1 \leqslant 3{,}4 \leqslant 5$. **Hérédité** : si $u_n \leqslant u_{n+1} \leqslant 5$, alors $0{,}4u_n + 3 \leqslant 0{,}4u_{n+1} + 3 \leqslant 0{,}4 \times 5 + 3$, c’est-à-dire $u_{n+1} \leqslant u_{n+2} \leqslant 5$. **Conclusion** : la propriété est vraie pour tout entier naturel $n$.
2. $(u_n)$ est croissante et majorée par $5$, donc elle converge.
3. $v_{n+1} = 0{,}4u_n + 3 - 5 = 0{,}4(u_n - 5) = 0{,}4v_n$. $(v_n)$ est géométrique de raison $0{,}4$ et de premier terme $-4$. Donc $u_n = 5 - 4 \times 0{,}4^n$. Comme $-1 < 0{,}4 < 1$, la limite est $5$.
:::

#### Exercice Une minoration
$(u_n)$ est définie par $u_0 = 1$ et, pour tout entier naturel $n$, $u_{n+1} = u_n + 2n + 3$.
1. Démontrer que $(u_n)$ est croissante.
2. Démontrer par récurrence que, pour tout entier naturel $n$, $u_n \geqslant n^2$.
3. En déduire la limite de $(u_n)$.
4. Démontrer que, pour tout entier naturel $n$, $u_n = (n+1)^2$.

::: corrige
1. $u_{n+1} - u_n = 2n + 3 > 0$ : la suite est strictement croissante.
2. **Initialisation** : $1 \geqslant 0$. **Hérédité** : si $u_n \geqslant n^2$, alors $u_{n+1} \geqslant n^2 + 2n + 3 \geqslant n^2 + 2n + 1 = (n+1)^2$. **Conclusion** : c’est vrai pour tout entier naturel $n$.
3. $n^2$ tend vers $+\infty$. Par comparaison, $(u_n)$ tend vers $+\infty$.
4. Par récurrence : $u_0 = 1 = (0+1)^2$, et si $u_n = (n+1)^2$, alors $u_{n+1} = n^2 + 2n + 1 + 2n + 3 = n^2 + 4n + 4 = (n+2)^2$.
:::

#### Exercice Une somme qui tend vers l’infini
Pour tout entier $n \geqslant 1$, on pose $S_n = \dfrac{1}{\sqrt{1}} + \dfrac{1}{\sqrt{2}} + \dots + \dfrac{1}{\sqrt{n}}$.
1. Combien la somme $S_n$ a-t-elle de termes ? Quel est le plus petit ?
2. En déduire que $S_n \geqslant \sqrt{n}$.
3. Déterminer la limite de $(S_n)$.

::: corrige
1. Elle a $n$ termes. Pour $1 \leqslant k \leqslant n$, $\sqrt{k} \leqslant \sqrt{n}$, donc $\dfrac{1}{\sqrt{k}} \geqslant \dfrac{1}{\sqrt{n}}$ : le plus petit terme est $\dfrac{1}{\sqrt{n}}$.
2. $S_n \geqslant n \times \dfrac{1}{\sqrt{n}} = \sqrt{n}$
3. $\sqrt{n}$ tend vers $+\infty$. Par comparaison, $(S_n)$ tend vers $+\infty$.
:::

#### Exercice Deux suites liées
$(u_n)$ et $(v_n)$ sont définies par $u_0 = 0$, $v_0 = 12$ et, pour tout entier naturel $n$, $u_{n+1} = \dfrac{2u_n + v_n}{3}$ et $v_{n+1} = \dfrac{u_n + 2v_n}{3}$.
1. Calculer $u_1$, $v_1$, $u_2$ et $v_2$.
2. On pose $d_n = v_n - u_n$. Démontrer que $(d_n)$ est géométrique de raison $\dfrac{1}{3}$ et exprimer $d_n$ en fonction de $n$.
3. On pose $s_n = u_n + v_n$. Démontrer que $(s_n)$ est constante.
4. En déduire $u_n$ et $v_n$ en fonction de $n$, puis leurs limites.

::: corrige
1. $u_1 = \dfrac{12}{3} = 4$ et $v_1 = \dfrac{24}{3} = 8$ ; $u_2 = \dfrac{8 + 8}{3} = \dfrac{16}{3}$ et $v_2 = \dfrac{4 + 16}{3} = \dfrac{20}{3}$.
2. $d_{n+1} = \dfrac{u_n + 2v_n - 2u_n - v_n}{3} = \dfrac{v_n - u_n}{3} = \dfrac{1}{3}d_n$. Comme $d_0 = 12$, $d_n = 12 \times \left(\dfrac{1}{3}\right)^n$.
3. $s_{n+1} = \dfrac{3u_n + 3v_n}{3} = s_n$. La suite est constante, égale à $s_0 = 12$.
4. $u_n = \dfrac{s_n - d_n}{2} = 6 - 6 \times \left(\dfrac{1}{3}\right)^n$ et $v_n = \dfrac{s_n + d_n}{2} = 6 + 6 \times \left(\dfrac{1}{3}\right)^n$. Les deux suites convergent vers $6$.
:::

### Niveau 4 · Problèmes

#### Exercice Un traitement régulier {Bac}
Un patient reçoit une première dose de $20$ mg d’un médicament. Chaque heure, son corps élimine $15$ % du médicament présent, puis on lui injecte $6$ mg. On note $u_n$ la quantité de médicament, en mg, présente dans son corps après $n$ heures, juste après l’injection. Ainsi, $u_0 = 20$.
1. Justifier que, pour tout entier naturel $n$, $u_{n+1} = 0{,}85u_n + 6$.
2. Démontrer par récurrence que, pour tout entier naturel $n$, $u_n \leqslant u_{n+1} \leqslant 40$.
3. Que peut-on en déduire pour la suite $(u_n)$ ?
4. On pose $v_n = u_n - 40$. Démontrer que $(v_n)$ est géométrique, puis que $u_n = 40 - 20 \times 0{,}85^n$.
5. Déterminer la limite de $(u_n)$ et interpréter le résultat.
6. Le traitement est efficace quand la quantité dépasse $35$ mg. À la calculatrice, déterminer au bout de combien d’heures c’est le cas.

::: corrige
1. Il reste $85$ % du médicament, puis on ajoute $6$ mg : $u_{n+1} = 0{,}85u_n + 6$.
2. **Initialisation** : $u_1 = 17 + 6 = 23$ et $20 \leqslant 23 \leqslant 40$. **Hérédité** : si $u_n \leqslant u_{n+1} \leqslant 40$, alors $0{,}85u_n + 6 \leqslant 0{,}85u_{n+1} + 6 \leqslant 34 + 6$, c’est-à-dire $u_{n+1} \leqslant u_{n+2} \leqslant 40$. **Conclusion** : c’est vrai pour tout entier naturel $n$.
3. Elle est croissante et majorée par $40$, donc elle converge.
4. $v_{n+1} = 0{,}85u_n + 6 - 40 = 0{,}85u_n - 34 = 0{,}85(u_n - 40) = 0{,}85v_n$. La raison est $0{,}85$ et $v_0 = -20$. Donc $v_n = -20 \times 0{,}85^n$ et $u_n = 40 - 20 \times 0{,}85^n$.
5. $-1 < 0{,}85 < 1$, donc $0{,}85^n$ tend vers $0$ et $(u_n)$ converge vers $40$. À long terme, la quantité de médicament se stabilise autour de $40$ mg.
6. $u_8 \approx 34{,}55$ et $u_9 \approx 35{,}37$ : au bout de $9$ heures.
:::

#### Exercice La méthode de Héron {Algorithmique}
On veut calculer une valeur approchée de $\sqrt{2}$. On pose $u_0 = 2$ et, pour tout entier naturel $n$, $u_{n+1} = \dfrac{1}{2}\left(u_n + \dfrac{2}{u_n}\right)$. On admet que, pour tout entier naturel $n$, $u_n > 0$.
1. Calculer $u_1$ et $u_2$ sous forme de fractions.
2. Démontrer que $u_{n+1}^2 - 2 = \left(\dfrac{u_n^2 - 2}{2u_n}\right)^2$. En déduire que, pour tout entier naturel $n$, $u_n^2 \geqslant 2$.
3. Démontrer que $(u_n)$ est décroissante, puis qu’elle converge.
4. On admet que la limite est $\sqrt{2}$. Compléter cette fonction, qui renvoie la première valeur $u_n$ telle que $u_n^2 - 2 \leqslant p$ :

```
def heron(p):
    u = 2
    while ... :
        u = ...
    return u
```

::: corrige
1. $u_1 = \dfrac{1}{2}(2 + 1) = \dfrac{3}{2}$ et $u_2 = \dfrac{1}{2}\left(\dfrac{3}{2} + \dfrac{4}{3}\right) = \dfrac{17}{12}$
2. $u_{n+1} = \dfrac{u_n^2 + 2}{2u_n}$, donc $u_{n+1}^2 - 2 = \dfrac{(u_n^2 + 2)^2 - 8u_n^2}{4u_n^2} = \dfrac{(u_n^2 - 2)^2}{4u_n^2}$. C’est un carré, donc $u_{n+1}^2 \geqslant 2$ pour tout entier naturel $n$. De plus, $u_0^2 = 4 \geqslant 2$.
3. $u_{n+1} - u_n = \dfrac{1}{2}\left(\dfrac{2}{u_n} - u_n\right) = \dfrac{2 - u_n^2}{2u_n} \leqslant 0$ : la suite est décroissante. Elle est minorée par $0$, donc elle converge.
4. Par exemple :

```
def heron(p):
    u = 2
    while u ** 2 - 2 > p:
        u = (u + 2 / u) / 2
    return u
```
:::

#### Exercice Aires emboîtées
On part d’un carré de côté $8$ cm. On joint les milieux de ses côtés pour obtenir un nouveau carré, et on recommence. On note $a_n$ l’aire, en cm², du $n$-ième carré obtenu, avec $a_0 = 64$.
1. Démontrer que $a_{n+1} = \dfrac{1}{2}a_n$.
2. Exprimer $a_n$ en fonction de $n$ et déterminer sa limite.
3. On note $S_n = a_0 + a_1 + \dots + a_n$. Exprimer $S_n$ en fonction de $n$.
4. Déterminer la limite de $(S_n)$. Ce résultat est-il surprenant ?

::: corrige
1. Si le carré a pour côté $c$, les milieux découpent quatre triangles rectangles isocèles de côtés $\dfrac{c}{2}$. Leur aire totale est $4 \times \dfrac{1}{2} \times \dfrac{c}{2} \times \dfrac{c}{2} = \dfrac{c^2}{2}$. Le nouveau carré a donc pour aire $c^2 - \dfrac{c^2}{2} = \dfrac{c^2}{2}$ : la moitié.
2. $a_n = 64 \times \left(\dfrac{1}{2}\right)^n$. La limite est $0$.
3. $S_n = 64 \times \dfrac{1 - \left(\frac{1}{2}\right)^{n+1}}{1 - \frac{1}{2}} = 128 - 128 \times \left(\dfrac{1}{2}\right)^{n+1} = 128 - 64 \times \left(\dfrac{1}{2}\right)^n$
4. La limite est $128$. On ajoute de plus en plus d’aires, mais la somme reste toujours inférieure à $128$ cm², car les aires ajoutées diminuent très vite.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Déterminer la limite de chaque suite.
   a. $u_n = \dfrac{6n^2 - n}{2n^2 + 5}$
   b. $u_n = 3^n - 4^n$
   c. $u_n = 2 + \dfrac{(-1)^n}{n + 1}$
2. Démontrer que toute suite croissante et non majorée tend vers $+\infty$.
3. $(w_n)$ est définie par $w_0 = 10$ et, pour tout entier naturel $n$, $w_{n+1} = 0{,}5w_n + 2$.
   a. Démontrer par récurrence que, pour tout entier naturel $n$, $4 \leqslant w_{n+1} \leqslant w_n$.
   b. En déduire que $(w_n)$ converge.
   c. On pose $t_n = w_n - 4$. Démontrer que $(t_n)$ est géométrique, puis déterminer la limite de $(w_n)$.

::: corrige
1. a. $u_n = \dfrac{6 - \frac{1}{n}}{2 + \frac{5}{n^2}}$ : la limite est $3$.
   b. $u_n = 4^n\left(\left(\dfrac{3}{4}\right)^n - 1\right)$ : la limite est $-\infty$.
   c. $2 - \dfrac{1}{n+1} \leqslant u_n \leqslant 2 + \dfrac{1}{n+1}$ : d’après le théorème des gendarmes, la limite est $2$.
2. Voir la démonstration du cours, partie 5.
3. a. **Initialisation** : $w_1 = 7$ et $4 \leqslant 7 \leqslant 10$. **Hérédité** : si $4 \leqslant w_{n+1} \leqslant w_n$, alors $0{,}5 \times 4 + 2 \leqslant 0{,}5w_{n+1} + 2 \leqslant 0{,}5w_n + 2$, soit $4 \leqslant w_{n+2} \leqslant w_{n+1}$. **Conclusion** : c’est vrai pour tout entier naturel $n$.
   b. $(w_n)$ est décroissante et minorée par $4$, donc elle converge.
   c. $t_{n+1} = 0{,}5w_n + 2 - 4 = 0{,}5(w_n - 4) = 0{,}5t_n$. Donc $t_n = 6 \times 0{,}5^n$ et $w_n = 4 + 6 \times 0{,}5^n$. Comme $-1 < 0{,}5 < 1$, la limite est $4$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Déterminer la limite de chaque suite.
   a. $u_n = -n^2 + 100n$
   b. $u_n = \dfrac{5^n - 1}{5^n + 3}$
   c. $u_n = n^2 - 4\sin(n)$
2. $q$ est un réel strictement supérieur à $1$. Démontrer que $\displaystyle\lim_{n \to +\infty} q^n = +\infty$. On pourra utiliser l’inégalité de Bernoulli.
3. Une médiathèque compte $1\,500$ abonnés en 2026. Chaque année, $80$ % des abonnés se réabonnent et il y a $400$ nouveaux abonnés. On note $a_n$ le nombre d’abonnés en $2026 + n$.
   a. Exprimer $a_{n+1}$ en fonction de $a_n$.
   b. On pose $b_n = a_n - 2\,000$. Démontrer que $(b_n)$ est géométrique.
   c. Exprimer $a_n$ en fonction de $n$ et déterminer sa limite. Interpréter.

::: corrige
1. a. $u_n = n^2\left(-1 + \dfrac{100}{n}\right)$ : la limite est $-\infty$.
   b. $u_n = \dfrac{1 - \frac{1}{5^n}}{1 + \frac{3}{5^n}}$ : la limite est $1$.
   c. $u_n \geqslant n^2 - 4$ : par comparaison, la limite est $+\infty$.
2. Voir la démonstration du cours, partie 4.
3. a. $a_{n+1} = 0{,}8a_n + 400$
   b. $b_{n+1} = 0{,}8a_n + 400 - 2\,000 = 0{,}8a_n - 1\,600 = 0{,}8(a_n - 2\,000) = 0{,}8b_n$. $(b_n)$ est géométrique de raison $0{,}8$ et de premier terme $-500$.
   c. $a_n = 2\,000 - 500 \times 0{,}8^n$. La limite est $2\,000$ : à long terme, le nombre d’abonnés se rapproche de $2\,000$.
:::

#### Exercice Défi : la série harmonique {Approfondissement}
Pour tout entier $n \geqslant 1$, on pose $H_n = 1 + \dfrac{1}{2} + \dfrac{1}{3} + \dots + \dfrac{1}{n}$.
1. Démontrer que $(H_n)$ est croissante.
2. Démontrer que, pour tout entier $n \geqslant 1$, $H_{2n} - H_n \geqslant \dfrac{1}{2}$.
3. On suppose que $(H_n)$ converge vers un réel $\ell$. Vers quoi tend alors $H_{2n} - H_n$ ? Conclure.
4. En déduire la limite de $(H_n)$.

::: corrige
1. $H_{n+1} - H_n = \dfrac{1}{n+1} > 0$ : la suite est strictement croissante.
2. $H_{2n} - H_n = \dfrac{1}{n+1} + \dfrac{1}{n+2} + \dots + \dfrac{1}{2n}$. Cette somme a $n$ termes, tous supérieurs ou égaux à $\dfrac{1}{2n}$, donc elle est supérieure ou égale à $n \times \dfrac{1}{2n} = \dfrac{1}{2}$.
3. $H_{2n}$ et $H_n$ tendraient tous les deux vers $\ell$, donc leur différence tendrait vers $0$. C’est impossible, car elle est toujours supérieure ou égale à $\dfrac{1}{2}$. Donc $(H_n)$ ne converge pas.
4. Si $(H_n)$ était majorée, elle convergerait, car elle est croissante. Elle n’est donc pas majorée. Une suite croissante et non majorée tend vers $+\infty$ : $\displaystyle\lim_{n \to +\infty} H_n = +\infty$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Limites, série 1
Déterminer la limite de la suite.
1. $u_n = \dfrac{4n + 4}{3n + 1}$
2. $u_n = \dfrac{-2n^2 + 5}{6n + 5}$
3. $u_n = \dfrac{6n + 6}{5n^2 + 3}$
4. $u_n = -2 - 7 \times 0{,}7^n$
5. $u_n = \dfrac{-3n - 2}{n + 9}$
6. $u_n = \dfrac{-5n^2 + 1}{6n + 1}$
7. $u_n = 4 + 7 \times 0{,}6^n$
8. $u_n = 6 + 3 \times 0{,}75^n$

::: corrige
1. On factorise par $n$ en haut et en bas : $\displaystyle\lim_{n \to +\infty} u_n = \dfrac{4}{3}$
2. On factorise par $n^2$ en haut et par $n$ en bas : $\displaystyle\lim_{n \to +\infty} u_n = -\infty$
3. On factorise par $n$ en haut et par $n^2$ en bas : $\displaystyle\lim_{n \to +\infty} u_n = 0$
4. $\displaystyle\lim_{n \to +\infty} 0{,}7^n = 0$, donc $\displaystyle\lim_{n \to +\infty} u_n = -2$
5. On factorise par $n$ en haut et en bas : $\displaystyle\lim_{n \to +\infty} u_n = -3$
6. On factorise par $n^2$ en haut et par $n$ en bas : $\displaystyle\lim_{n \to +\infty} u_n = -\infty$
7. $\displaystyle\lim_{n \to +\infty} 0{,}6^n = 0$, donc $\displaystyle\lim_{n \to +\infty} u_n = 4$
8. $\displaystyle\lim_{n \to +\infty} 0{,}75^n = 0$, donc $\displaystyle\lim_{n \to +\infty} u_n = 6$
:::

#### Exercice Limites, série 2
Déterminer la limite de la suite.
1. $u_n = \dfrac{n^2 + 7}{3n + 7}$
2. $u_n = -7n^2 + 5n + 1$
3. $u_n = \dfrac{7n - 9}{3n^2 + 4}$
4. $u_n = \dfrac{-5n - 2}{6n^2 + 9}$
5. $u_n = \dfrac{-3n + 9}{6n + 6}$
6. $u_n = \dfrac{4n + 1}{3n + 4}$
7. $u_n = \dfrac{2n^2 + 8}{n + 8}$
8. $u_n = \dfrac{2n + 9}{3n^2 + 9}$

::: corrige
1. On factorise par $n^2$ en haut et par $n$ en bas : $\displaystyle\lim_{n \to +\infty} u_n = +\infty$
2. On factorise par $n^2$ : $\displaystyle\lim_{n \to +\infty} u_n = -\infty$
3. On factorise par $n$ en haut et par $n^2$ en bas : $\displaystyle\lim_{n \to +\infty} u_n = 0$
4. On factorise par $n$ en haut et par $n^2$ en bas : $\displaystyle\lim_{n \to +\infty} u_n = 0$
5. On factorise par $n$ en haut et en bas : $\displaystyle\lim_{n \to +\infty} u_n = -\dfrac{1}{2}$
6. On factorise par $n$ en haut et en bas : $\displaystyle\lim_{n \to +\infty} u_n = \dfrac{4}{3}$
7. On factorise par $n^2$ en haut et par $n$ en bas : $\displaystyle\lim_{n \to +\infty} u_n = +\infty$
8. On factorise par $n$ en haut et par $n^2$ en bas : $\displaystyle\lim_{n \to +\infty} u_n = 0$
:::

#### Exercice Expression et suite auxiliaire
Exprimer $u_n$ en fonction de $n$, pour tout entier naturel $n$.
1. $u_0 = 35$ et $u_{n+1} = 0{,}9u_n + 2{,}9$
2. $u_0 = -5$ et $u_{n+1} = 0{,}9u_n - 0{,}9$
3. $u_0 = 8$ et $u_{n+1} = 0{,}2u_n + 12{,}8$
4. $u_0 = 5$ et $u_{n+1} = 0{,}6u_n + 3{,}2$
5. $u_0 = 26$ et $u_{n+1} = -2u_n + 57$
6. $u_0 = 14$ et $u_{n+1} = -2u_n + 39$

::: corrige
1. $\ell = 29$ ; $u_n = 29 + 6 \times 0{,}9^n$
2. $\ell = -9$ ; $u_n = -9 + 4 \times 0{,}9^n$
3. $\ell = 16$ ; $u_n = 16 - 8 \times 0{,}2^n$
4. $\ell = 8$ ; $u_n = 8 - 3 \times 0{,}6^n$
5. $\ell = 19$ ; $u_n = 19 + 7 \times (-2)^n$
6. $\ell = 13$ ; $u_n = 13 + (-2)^n$
:::
