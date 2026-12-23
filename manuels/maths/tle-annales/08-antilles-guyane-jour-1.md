---
titre: Antilles-Guyane 2026, jour 1
niveau: Bac spécialité
matiere: maths
numero: 8
type: sujet
epreuve: bac
objectifs: Probabilités et sommes de variables | Équation différentielle et suite | Vrai ou faux dans l’espace | Logarithme et intégration par parties
---

<p class="src">Baccalauréat général, épreuve de spécialité mathématiques, session 2026. Sujet recopié d’après la transcription de l’APMEP.</p>

#### Exercice Les réacteurs nucléaires {4 points}
**Partie A**
L’agence de sûreté nucléaire (ASNR) contrôle les installations des centrales nucléaires afin de garantir leur sécurité et leur conformité. La fréquence des contrôles dépend de l’état du réacteur.
On considère que dans le parc nucléaire français :
- $20$ % des réacteurs sont en arrêt pour maintenance ;
- $5$ % des réacteurs fonctionnent au ralenti ;
- le reste des réacteurs du parc nucléaire est en état de fonctionnement normal.

On considère également que parmi les réacteurs en arrêt, $85$ % sont contrôlés et que parmi les réacteurs fonctionnant au ralenti, $60$ % sont contrôlés.
On choisit au hasard un réacteur dans le parc nucléaire français, et on note :
- $A$ l’évènement « Le réacteur est en arrêt » ;
- $R$ l’évènement « Le réacteur fonctionne au ralenti » ;
- $N$ l’évènement « Le réacteur fonctionne normalement » ;
- $C$ l’évènement « Le réacteur subit un contrôle ».

Pour un évènement quelconque $E$, on désigne par $\overline{E}$ son évènement contraire et par $P(E)$ sa probabilité.
On note $x$ la probabilité que le réacteur subisse un contrôle sachant qu’il fonctionne normalement, c’est-à-dire $x = P_N(C)$.

1. Recopier l’arbre des probabilités ci-dessous en complétant les pointillés à l’aide des données de l’énoncé.

   <figure class="fig"><svg viewBox="0 0 280 214" width="280" height="214" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="245.0" y="163.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="245.0" y="197.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="245.0" y1="183.0" x2="254.6" y2="183.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="180.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">N</text><line x1="14.0" y1="107.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="72.9" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="14.0" y1="107.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="111.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="14.0" y1="107.0" x2="113.0" y2="175.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="149.1" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="175.0" x2="239.0" y2="158.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="169.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">x</text><line x1="140.0" y1="175.0" x2="239.0" y2="192.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="188.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text></svg></figure>


2. Calculer la probabilité que le réacteur soit en arrêt et qu’il subisse un contrôle.

On sait de plus que la probabilité qu’un réacteur du parc nucléaire soit contrôlé est égale à $0{,}35$.

3. Montrer que la probabilité $x$ est égale à $0{,}2$.
4. Le réacteur choisi subit un contrôle. Déterminer la probabilité qu’il fonctionne normalement.

**Partie B**
Dans le Sud de la France, on compte $12$ réacteurs nucléaires qu’on numérote de $1$ à $12$.
On sait que lorsque le réacteur fonctionne normalement, sa production journalière est égale à $16$ GWh (gigawattheure), lorsque le réacteur fonctionne au ralenti, sa production journalière est réduite à $10$ GWh et enfin lorsque le réacteur est à l’arrêt, sa production journalière est nulle.
On rappelle que $P(N) = 0{,}75$, $P(R) = 0{,}05$ et $P(A) = 0{,}20$.

1. On désigne par $X$ la variable aléatoire qui modélise la production journalière en GWh d’un réacteur.
   a. Recopier le tableau ci-dessous et compléter les pointillés donnant la loi de probabilité de la variable aléatoire $X$. On notera $k$ les valeurs prises par la variable aléatoire $X$ et $p_k$ les probabilités égales à $P(X=k)$.
      <table class="tab mini"><tr><td><b>$k$</b></td><td>$0$</td><td>…</td><td>…</td></tr><tr><td><b>$p_k$</b></td><td>$0{,}20$</td><td>…</td><td>…</td></tr></table>
   b. Montrer que l’espérance $E(X)$ de la variable aléatoire $X$ est égale à $12{,}5$ et que sa variance $V(X)$ est égale à $40{,}75$.
2. Pour tout entier naturel $i$ compris entre $1$ et $12$, on note $X_i$ la variable aléatoire qui modélise la production journalière en GWh du $i$-ème réacteur.
   Ainsi, par exemple, $X_2$ désigne la variable aléatoire qui modélise la production journalière en GWh du 2<sup>e</sup> réacteur.
   On suppose que les variables $X_1, X_2, \ldots, X_{12}$ suivent la même loi de probabilité que la variable aléatoire $X$, et qu’elles sont indépendantes.
   On considère la variable aléatoire $S$ qui donne la production totale journalière des $12$ réacteurs. On a ainsi $S = X_1 + X_2 + \cdots + X_{12}$.
   On note $E(S)$ l’espérance de la variable aléatoire $S$ et $V(S)$ sa variance.
   a. Montrer que $E(S) = 150$ et $V(S) = 489$.
   b. Afin d’éviter le risque de surcharge du réseau et de couvrir l’ensemble des besoins en électricité, la production totale journalière des $12$ réacteurs doit être comprise strictement entre $100$ GWh et $200$ GWh.
      Peut-on affirmer que la probabilité d’éviter le risque de surcharge et de couvrir l’ensemble des besoins en électricité est supérieure à $0{,}80$ ? Justifier.

::: corrige
**Partie A**

1. $P(N) = 1 - 0{,}2 - 0{,}05 = 0{,}75$

<figure class="fig"><svg viewBox="0 0 280 214" width="280" height="214" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="245.0" y="163.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="245.0" y="197.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="245.0" y1="183.0" x2="254.6" y2="183.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="180.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">N</text><line x1="14.0" y1="107.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="72.9" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,2</text><line x1="14.0" y1="107.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="111.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,05</text><line x1="14.0" y1="107.0" x2="113.0" y2="175.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="149.1" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,75</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,85</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,15</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="140.0" y1="175.0" x2="239.0" y2="158.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="169.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">x</text><line x1="140.0" y1="175.0" x2="239.0" y2="192.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="188.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">1 − x</text></svg></figure>


2. $P(A \cap C) = 0{,}2 \times 0{,}85 = 0{,}17$
3. $A$, $R$ et $N$ forment une partition de l’univers. D’après la formule des probabilités totales :
   $0{,}35 = 0{,}17 + 0{,}05 \times 0{,}6 + 0{,}75x$, donc $0{,}75x = 0{,}35 - 0{,}2 = 0{,}15$ et $x = \dfrac{0{,}15}{0{,}75} = 0{,}2$.
4. $P_C(N) = \dfrac{P(N \cap C)}{P(C)} = \dfrac{0{,}15}{0{,}35} = \dfrac{3}{7} \approx 0{,}43$

**Partie B**

1. a. Les valeurs sont $0$ (à l’arrêt), $10$ (au ralenti) et $16$ (fonctionnement normal).
      <table class="tab mini"><tr><td><b>$k$</b></td><td>$0$</td><td>$10$</td><td>$16$</td></tr><tr><td><b>$p_k$</b></td><td>$0{,}20$</td><td>$0{,}05$</td><td>$0{,}75$</td></tr></table>
   b. $E(X) = 0 \times 0{,}2 + 10 \times 0{,}05 + 16 \times 0{,}75 = 0{,}5 + 12 = 12{,}5$
      $V(X) = E(X^2) - E(X)^2 = 100 \times 0{,}05 + 256 \times 0{,}75 - 12{,}5^2 = 197 - 156{,}25 = 40{,}75$
2. a. Par linéarité, $E(S) = 12 \times E(X) = 12 \times 12{,}5 = 150$. Les variables sont indépendantes, donc $V(S) = 12 \times V(X) = 12 \times 40{,}75 = 489$.
   b. L’évènement $(100 < S < 200)$ s’écrit $|S - 150| < 50$. D’après l’inégalité de Bienaymé-Tchebychev :
      $P(|S - 150| \geqslant 50) \leqslant \dfrac{V(S)}{50^2} = \dfrac{489}{2\,500} = 0{,}1956$, donc $P(100 < S < 200) \geqslant 1 - 0{,}1956 = 0{,}8044$.
      $0{,}8044 > 0{,}80$ : la réponse est oui.

*À revoir : chapitre 11 (probabilités), chapitre 12 (sommes de variables aléatoires), chapitre 13 (inégalité de Bienaymé-Tchebychev).*
:::

#### Exercice Un médicament, deux protocoles {6 points}
Un médicament est administré à un patient par voie intraveineuse.
La notice du médicament indique que :
- le traitement doit durer au moins $7$ h ;
- lorsque sa quantité, en mg, présente dans le sang est supérieure ou égale à $3$ mg, il y a un risque de toxicité.

On s’intéresse à la quantité de médicament présente dans le sang au cours du temps sachant que le patient reçoit une première dose de $1$ mg.
Deux protocoles sont étudiés dans les deux parties qui sont indépendantes.
**Partie A : étude du premier protocole**
Après l’injection de la première dose, une quantité supplémentaire de médicament est administrée régulièrement et de façon continue à un patient mis sous perfusion.
Dans cette partie, on modélise la quantité de médicament présente dans le sang du patient par une fonction $q$ définie sur $[0 \,;\, +\infty[$, où $q(t)$ désigne la quantité, en mg, de médicament présente dans le sang du patient, et $t$ représente le temps, en heure, écoulé depuis l’injection initiale. On a ainsi $q(0) = 1$.
On admet que :
- la fonction $q$ est dérivable sur $[0 \,;\, +\infty[$ et on note $q'$ sa fonction dérivée ;
- la fonction $q$ est solution sur $[0 \,;\, +\infty[$ de l’équation différentielle $(E)$ :
   $$y' = -\frac{3}{10}y + 1$$
   où $y$ est une fonction de la variable réelle $t$, définie et dérivable sur l’intervalle $[0 \,;\, +\infty[$, et $y'$ sa fonction dérivée.
1. Donner les solutions sur $[0 \,;\, +\infty[$ de l’équation différentielle $(E)$.
2. Montrer que pour tout réel $t$ appartenant à $[0 \,;\, +\infty[$, $q(t) = \dfrac{10}{3} - \dfrac{7}{3}\mathrm{e}^{-\frac{3}{10}t}$.
3. Déterminer la limite de la fonction $q$ en $+\infty$. Interpréter cette valeur dans le contexte de l’exercice.
4. Étudier les variations de la fonction $q$ sur $[0 \,;\, +\infty[$.
5. Déterminer, en résolvant une inéquation, au bout de combien de temps après l’injection initiale le médicament présente un risque pour le patient. On donnera la valeur exacte puis une valeur approchée à $10^{-1}$.
6. D’après ce modèle, le protocole présente-t-il un risque pour le patient ? Justifier.

**Partie B : étude du second protocole**
On injecte au patient une première dose de médicament de $1$ mg. On admet que la quantité de médicament présente dans le sang du patient baisse de $30$ % toutes les heures. Pour compenser cette baisse, on injecte une dose supplémentaire de $0{,}75$ mg de médicament toutes les heures.
On modélise la situation par une suite $(u_n)$, où, pour tout entier naturel $n$, $u_n$ représente la quantité, en mg, de médicament présente dans le sang du patient au bout de $n$ heures écoulées depuis l’injection initiale.
Sous ces conditions, on a $u_0 = 1$.

1. Justifier que pour tout entier naturel $n$, $u_{n+1} = 0{,}7 \times u_n + 0{,}75$.
2. a. Montrer par récurrence que pour tout entier naturel $n$, $u_n \leqslant u_{n+1} \leqslant 4$.
   b. En déduire que la suite $(u_n)$ est convergente.
   c. Déterminer la limite $\ell$ de la suite $(u_n)$.
   d. D’après ce modèle, le traitement présente-t-il un risque pour le patient ? Justifier.
3. On considère la suite $(v_n)$ définie, pour tout entier naturel $n$, par $v_n = u_n - 2{,}5$.
   a. Montrer que $(v_n)$ est une suite géométrique dont on précisera la raison et le terme initial.
   b. Montrer que pour tout entier naturel $n$, $u_n = 2{,}5 - 1{,}5 \times 0{,}7^n$.
4. D’après ce modèle, au bout de combien d’injections supplémentaires la quantité de médicament présente dans le sang de ce patient dépasse-t-elle $2{,}4$ mg ?

::: corrige
**Partie A**

1. $(E)$ est de la forme $y' = ay + b$, avec $a = -\dfrac{3}{10}$ et $b = 1$, et $-\dfrac{b}{a} = \dfrac{10}{3}$. Les solutions sont les fonctions $t \mapsto C\mathrm{e}^{-\frac{3}{10}t} + \dfrac{10}{3}$, où $C$ est un réel.
2. $q(0) = 1$ donne $C + \dfrac{10}{3} = 1$, donc $C = -\dfrac{7}{3}$. Pour tout $t \geqslant 0$, $q(t) = \dfrac{10}{3} - \dfrac{7}{3}\mathrm{e}^{-\frac{3}{10}t}$.
3. $\lim\limits_{t \to +\infty} \mathrm{e}^{-\frac{3}{10}t} = 0$, donc $\lim\limits_{t \to +\infty} q(t) = \dfrac{10}{3}$. Si la perfusion durait très longtemps, la quantité de médicament dans le sang se rapprocherait de $\dfrac{10}{3}$ mg, soit environ $3{,}3$ mg.
4. $q'(t) = -\dfrac{7}{3} \times \left(-\dfrac{3}{10}\right)\mathrm{e}^{-\frac{3}{10}t} = \dfrac{7}{10}\mathrm{e}^{-\frac{3}{10}t} > 0$ : $q$ est strictement croissante sur $[0 \,;\, +\infty[$.
5. Il y a un risque lorsque $q(t) \geqslant 3$ :
   $\dfrac{10}{3} - \dfrac{7}{3}\mathrm{e}^{-\frac{3}{10}t} \geqslant 3 \iff \dfrac{7}{3}\mathrm{e}^{-\frac{3}{10}t} \leqslant \dfrac{1}{3} \iff \mathrm{e}^{-\frac{3}{10}t} \leqslant \dfrac{1}{7} \iff -\dfrac{3}{10}t \leqslant -\ln 7 \iff t \geqslant \dfrac{10\ln 7}{3}$
   Le médicament présente un risque à partir de $\dfrac{10\ln 7}{3}$ h, soit environ $6{,}5$ h.
6. Le traitement doit durer au moins $7$ h, et $7 > 6{,}5$ : le seuil de $3$ mg est dépassé avant la fin. Ce protocole présente un risque.

**Partie B**

1. Baisser de $30$ %, c’est multiplier par $0{,}7$. On ajoute ensuite $0{,}75$ mg, donc $u_{n+1} = 0{,}7u_n + 0{,}75$.
2. a. On note $P(n)$ la propriété « $u_n \leqslant u_{n+1} \leqslant 4$ ».
      **Initialisation.** $u_0 = 1$ et $u_1 = 0{,}7 + 0{,}75 = 1{,}45$, donc $u_0 \leqslant u_1 \leqslant 4$ : $P(0)$ est vraie.
      **Hérédité.** On suppose que $u_n \leqslant u_{n+1} \leqslant 4$ pour un entier naturel $n$. On multiplie par $0{,}7 > 0$, puis on ajoute $0{,}75$ : $u_{n+1} \leqslant u_{n+2} \leqslant 0{,}7 \times 4 + 0{,}75$.
      Or $0{,}7 \times 4 + 0{,}75 = 3{,}55 \leqslant 4$. Donc $P(n + 1)$ est vraie.
      **Conclusion.** Pour tout entier naturel $n$, $u_n \leqslant u_{n+1} \leqslant 4$.
   b. $(u_n)$ est croissante et majorée par $4$, donc elle est convergente.
   c. Par passage à la limite dans la relation de récurrence, $\ell = 0{,}7\ell + 0{,}75$, donc $0{,}3\ell = 0{,}75$ et $\ell = 2{,}5$.
   d. $(u_n)$ est croissante et converge vers $2{,}5$ : pour tout $n$, $u_n \leqslant 2{,}5 < 3$. Selon ce modèle, le traitement ne présente pas de risque.
3. a. $v_{n+1} = u_{n+1} - 2{,}5 = 0{,}7u_n - 1{,}75 = 0{,}7(u_n - 2{,}5) = 0{,}7v_n$
      $(v_n)$ est géométrique de raison $0{,}7$ et de premier terme $v_0 = 1 - 2{,}5 = -1{,}5$.
   b. $v_n = -1{,}5 \times 0{,}7^n$ et $u_n = v_n + 2{,}5$, donc $u_n = 2{,}5 - 1{,}5 \times 0{,}7^n$.
4. $u_n > 2{,}4 \iff 1{,}5 \times 0{,}7^n < 0{,}1 \iff 0{,}7^n < \dfrac{1}{15} \iff n > \dfrac{-\ln 15}{\ln 0{,}7}$, car $\ln 0{,}7 < 0$.
   Or $\dfrac{-\ln 15}{\ln 0{,}7} \approx 7{,}59$. La quantité dépasse $2{,}4$ mg au bout de $8$ injections supplémentaires.

*À revoir : chapitre 1 (récurrence), chapitre 2 (limites de suites), chapitre 6 (logarithme), chapitre 8 (équations différentielles).*
:::

#### Exercice Vrai ou faux dans l’espace {4 points}
Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Justifier la réponse donnée. Une réponse non justifiée ne rapporte aucun point.
L’espace est muni d’un repère orthonormé $(O \,;\, \vec{\imath},\vec{\jmath},\vec{k})$.
On considère :
- les points $S(-1 \,;\, \sqrt{2} \,;\, -4)$, $A(2 \,;\, \sqrt{2} \,;\, -1)$, $B(1 \,;\, \sqrt{2} \,;\, 0)$ et $C(2 \,;\, 0 \,;\, -1)$ ;
- la droite $d$ dont une représentation paramétrique est donnée par :
   $$\begin{cases} x = 2-k\\ y = \sqrt{2}\,k\\ z = -1-k \end{cases}, \quad k \in \mathbb{R}$$
- le plan $P$ dont une équation cartésienne est : $x - z + 1 = 0$.

On admet que les points $A$, $B$ et $C$ ne sont pas alignés.
**Affirmation 1 :** Le vecteur $\overrightarrow{SA}$ est un vecteur normal au plan $(ABC)$.
**Affirmation 2 :** Les droites $(SB)$ et $d$ sont sécantes.
**Affirmation 3 :** La droite $d$ est parallèle au plan $P$.
**Affirmation 4 :** Le projeté orthogonal de $S$ sur le plan $P$ est le point $H$ de coordonnées $(-3 \,;\, \sqrt{2} \,;\, -2)$.

::: corrige
**Affirmation 1 : vraie.** $\overrightarrow{SA}\begin{pmatrix} 3 \\ 0 \\ 3 \end{pmatrix}$, $\overrightarrow{AB}\begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}$ et $\overrightarrow{AC}\begin{pmatrix} 0 \\ -\sqrt{2} \\ 0 \end{pmatrix}$.
$\overrightarrow{SA} \cdot \overrightarrow{AB} = -3 + 0 + 3 = 0$ et $\overrightarrow{SA} \cdot \overrightarrow{AC} = 0$. $\overrightarrow{SA}$ est orthogonal à deux vecteurs non colinéaires du plan $(ABC)$ : il est normal à ce plan.

**Affirmation 2 : fausse.** $\overrightarrow{SB}\begin{pmatrix} 2 \\ 0 \\ 4 \end{pmatrix}$ : les points de $(SB)$ ont pour coordonnées $\left(-1 + 2s \,;\, \sqrt{2} \,;\, -4 + 4s\right)$, avec $s \in \mathbb{R}$.
En un point commun à $d$, $\sqrt{2}\,k = \sqrt{2}$, donc $k = 1$ : ce serait le point $\left(1 \,;\, \sqrt{2} \,;\, -2\right)$. Alors $-1 + 2s = 1$, donc $s = 1$ et la troisième coordonnée serait $-4 + 4 = 0 \neq -2$.
Il n’y a pas de point commun : les droites ne sont pas sécantes.

**Affirmation 3 : vraie.** $d$ est dirigée par $\vec{u}\begin{pmatrix} -1 \\ \sqrt{2} \\ -1 \end{pmatrix}$ et $P$ a pour vecteur normal $\vec{n}\begin{pmatrix} 1 \\ 0 \\ -1 \end{pmatrix}$.
$\vec{u} \cdot \vec{n} = -1 + 0 + 1 = 0$ : $d$ est parallèle à $P$.

**Affirmation 4 : vraie.** $-3 - (-2) + 1 = 0$, donc $H$ appartient à $P$. De plus, $\overrightarrow{SH}\begin{pmatrix} -2 \\ 0 \\ 2 \end{pmatrix} = -2\vec{n}$ : $(SH)$ est orthogonale à $P$.
$H$ est donc le projeté orthogonal de $S$ sur $P$.

*À revoir : chapitre 14 (droites et plans), chapitre 15 (orthogonalité), chapitre 16 (représentations paramétriques et équations cartésiennes).*
:::

#### Exercice Des points d’inflexion alignés {6 points}
**Partie A : lecture graphique**
On considère une fonction $f$ définie et deux fois dérivable sur l’intervalle $\left]\dfrac{1}{2} \,;\, +\infty\right[$. On note $f'$ sa fonction dérivée et $f''$ sa fonction dérivée seconde.
On a tracé, dans un repère orthogonal, la courbe de la fonction $f$, notée $\mathcal{C}$, ainsi que la tangente $T$ à $\mathcal{C}$ au point $A(1 \,;\, 0)$. On précise que $T$ passe par le point $B(0 \,;\, -2)$.
On répondra aux questions suivantes en les justifiant à l’aide du graphique.

<figure class="fig"><svg viewBox="0 0 392 342" width="392" height="342" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="318.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="122.0" y1="12.0" x2="122.0" y2="318.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="206.0" y1="12.0" x2="206.0" y2="318.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="290.0" y1="12.0" x2="290.0" y2="318.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="374.0" y1="12.0" x2="374.0" y2="318.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="318.0" x2="374.0" y2="318.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="284.0" x2="374.0" y2="284.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="250.0" x2="374.0" y2="250.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="216.0" x2="374.0" y2="216.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="182.0" x2="374.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="148.0" x2="374.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="114.0" x2="374.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="80.0" x2="374.0" y2="80.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="46.0" x2="374.0" y2="46.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="374.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="216.0" x2="383.0" y2="216.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="318.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M378.0 212.0L384.0 216.0L378.0 220.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="80.1,318.0 81.3,276.6 82.5,266.5 83.8,260.6 85.0,256.5 86.2,253.3 87.4,250.6 88.7,248.4 89.9,246.4 91.1,244.6 92.3,242.9 93.6,241.4 94.8,240.0 96.0,238.6 97.2,237.3 98.5,236.1 99.7,234.9 100.9,233.8 102.1,232.6 103.4,231.5 104.6,230.4 105.8,229.4 107.0,228.3 108.3,227.3 109.5,226.2 110.7,225.2 111.9,224.2 113.2,223.2 114.4,222.2 115.6,221.2 116.8,220.2 118.1,219.2 119.3,218.2 120.5,217.2 121.7,216.2 123.0,215.2 124.2,214.2 125.4,213.2 126.6,212.2 127.9,211.2 129.1,210.3 130.3,209.3 131.5,208.3 132.8,207.3 134.0,206.2 135.2,205.2 136.4,204.2 137.7,203.2 138.9,202.2 140.1,201.2 141.3,200.2 142.6,199.1 143.8,198.1 145.0,197.1 146.2,196.0 147.5,195.0 148.7,194.0 149.9,192.9 151.1,191.9 152.4,190.8 153.6,189.8 154.8,188.7 156.0,187.7 157.2,186.6 158.5,185.5 159.7,184.4 160.9,183.4 162.1,182.3 163.4,181.2 164.6,180.1 165.8,179.0 167.0,177.9 168.3,176.8 169.5,175.7 170.7,174.6 171.9,173.5 173.2,172.4 174.4,171.3 175.6,170.2 176.8,169.1 178.1,167.9 179.3,166.8 180.5,165.7 181.7,164.5 183.0,163.4 184.2,162.2 185.4,161.1 186.6,159.9 187.9,158.8 189.1,157.6 190.3,156.5 191.5,155.3 192.8,154.1 194.0,153.0 195.2,151.8 196.4,150.6 197.7,149.4 198.9,148.2 200.1,147.1 201.3,145.9 202.6,144.7 203.8,143.5 205.0,142.3 206.2,141.1 207.5,139.9 208.7,138.6 209.9,137.4 211.1,136.2 212.4,135.0 213.6,133.8 214.8,132.5 216.0,131.3 217.3,130.1 218.5,128.8 219.7,127.6 220.9,126.4 222.2,125.1 223.4,123.9 224.6,122.6 225.8,121.4 227.1,120.1 228.3,118.9 229.5,117.6 230.7,116.3 231.9,115.1 233.2,113.8 234.4,112.5 235.6,111.2 236.8,110.0 238.1,108.7 239.3,107.4 240.5,106.1 241.7,104.8 243.0,103.5 244.2,102.2 245.4,100.9 246.6,99.6 247.9,98.3 249.1,97.0 250.3,95.7 251.5,94.4 252.8,93.1 254.0,91.7 255.2,90.4 256.4,89.1 257.7,87.8 258.9,86.4 260.1,85.1 261.3,83.8 262.6,82.4 263.8,81.1 265.0,79.8 266.2,78.4 267.5,77.1 268.7,75.7 269.9,74.4 271.1,73.0 272.4,71.7 273.6,70.3 274.8,68.9 276.0,67.6 277.3,66.2 278.5,64.8 279.7,63.5 280.9,62.1 282.2,60.7 283.4,59.3 284.6,57.9 285.8,56.6 287.1,55.2 288.3,53.8 289.5,52.4 290.7,51.0 292.0,49.6 293.2,48.2 294.4,46.8 295.6,45.4 296.9,44.0 298.1,42.6 299.3,41.2 300.5,39.8 301.7,38.4 303.0,37.0 304.2,35.5 305.4,34.1 306.6,32.7 307.9,31.3 309.1,29.8 310.3,28.4 311.5,27.0 312.8,25.6 314.0,24.1 315.2,22.7 316.4,21.2 317.7,19.8 318.9,18.4 320.1,16.9 321.3,15.5 322.6,14.0 323.8,12.6 324.3,12.0" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><line x1="38.0" y1="284.0" x2="374.0" y2="12.0" stroke="#2F5BFF" stroke-width="1.9"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="230.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="230.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="206.0" y="230.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="290.0" y="230.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="374.0" y="230.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="322.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="288.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="254.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="186.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="152.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="118.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="84.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="50.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><circle cx="122.0" cy="216.0" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="113.0" y="206.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">A</text><circle cx="38.0" cy="284.0" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="51.0" y="297.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="269.0" y="36.4" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="315.2" y="97.6" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">T</text></svg></figure>


1. Déterminer $f'(1)$.
2. La fonction $f$ est-elle concave sur $\left]\dfrac{1}{2} \,;\, +\infty\right[$ ?
3. Déterminer $f''(1)$.

**Partie B : étude de fonction**
On admet que la fonction représentée graphiquement dans la partie A est définie sur l’intervalle $\left]\dfrac{1}{2} \,;\, +\infty\right[$ par :
$$f(x) = x\ln(2x-1)$$
où $\ln$ désigne la fonction logarithme népérien.
On rappelle que :
- la fonction $f$ est deux fois dérivable sur l’intervalle $\left]\dfrac{1}{2} \,;\, +\infty\right[$, que $f'$ désigne sa fonction dérivée et $f''$ sa fonction dérivée seconde ;
- $\mathcal{C}$ désigne la courbe représentative de la fonction $f$ sur l’intervalle $\left]\dfrac{1}{2} \,;\, +\infty\right[$.
1. Déterminer, en justifiant, la limite de la fonction $f$ en $\dfrac{1}{2}$. En déduire une interprétation graphique.
2. Résoudre l’équation $f(x) = 0$ sur l’intervalle $\left]\dfrac{1}{2} \,;\, +\infty\right[$.
3. On admet que pour tout réel $x$ appartenant à l’intervalle $\left]\dfrac{1}{2} \,;\, +\infty\right[$ :
   $$f'(x) = \ln(2x-1) + \dfrac{2x}{2x-1}.$$
   a. Montrer que pour tout réel $x$ appartenant à l’intervalle $\left]\dfrac{1}{2} \,;\, +\infty\right[$ :
      $$f''(x) = \dfrac{4(x-1)}{(2x-1)^2}.$$
   b. Montrer que $\mathcal{C}$ admet un unique point d’inflexion et que ce point est l’intersection de $\mathcal{C}$ avec l’axe des abscisses.
4. a. Montrer que la fonction $f$ est positive sur l’intervalle $[1 \,;\, 2]$.
   b. On admet que pour tout $x$ appartenant à l’intervalle $\left]\dfrac{1}{2} \,;\, +\infty\right[$, on a :
      $$\dfrac{x^2}{2x-1} = \dfrac{1}{2}x + \dfrac{1}{4} + \dfrac{1}{8}\times\dfrac{2}{2x-1}.$$
      Montrer que :
      $$\int_{1}^{2} \dfrac{x^2}{2x-1}\,\mathrm{d}x = 1 + \dfrac{1}{8}\ln (3).$$
   c. On note $\mathcal{A}$ l’aire du domaine délimité par la courbe $\mathcal{C}$, l’axe des abscisses et les droites d’équation $x=1$ et $x=2$.
      En vous aidant d’une intégration par parties, déterminer la valeur exacte de l’aire $\mathcal{A}$ en unité d’aire.

**Partie C : généralisation**
On désigne par $a$ un réel strictement positif et par $f_a$ la fonction définie sur l’intervalle $\left]\dfrac{1}{a} \,;\, +\infty\right[$ par :
$$f_a(x) = x\ln(ax - 1).$$
On admet que $f_a$ est deux fois dérivable sur l’intervalle $\left]\dfrac{1}{a} \,;\, +\infty\right[$. On note $f_a'$ sa fonction dérivée, $f_a''$ sa fonction dérivée seconde, et $\mathcal{C}_a$ sa représentation graphique.
On admet que pour tout $x$ appartenant à l’intervalle $\left]\dfrac{1}{a} \,;\, +\infty\right[$ :
$$f_a''(x) = \dfrac{a(ax-2)}{(ax-1)^2}.$$

1. Montrer que pour tout réel $a$ strictement positif, la courbe $\mathcal{C}_a$ admet un unique point d’inflexion $A_a$.
2. Montrer que les points $A_a$ sont alignés, $a$ appartenant à l’intervalle $]0 \,;\, +\infty[$.

::: corrige
**Partie A**

1. $f'(1)$ est le coefficient directeur de $T$, qui passe par $A(1 \,;\, 0)$ et $B(0 \,;\, -2)$ : $f'(1) = \dfrac{0 - (-2)}{1 - 0} = 2$.
2. Non : pour $x > 1$, la courbe est au-dessus de sa tangente $T$. Une fonction concave a une courbe située en dessous de toutes ses tangentes.
3. La courbe traverse sa tangente en $A$ : $A$ est un point d’inflexion. Donc $f''(1) = 0$.

**Partie B**

1. Quand $x$ tend vers $\dfrac{1}{2}$, $2x - 1$ tend vers $0$ par valeurs positives, donc $\ln(2x - 1)$ tend vers $-\infty$. Comme $x$ tend vers $\dfrac{1}{2} > 0$, $\lim\limits_{x \to \frac{1}{2}} f(x) = -\infty$.
   La droite d’équation $x = \dfrac{1}{2}$ est asymptote à $\mathcal{C}$.
2. $x > 0$, donc $f(x) = 0 \iff \ln(2x - 1) = 0 \iff 2x - 1 = 1 \iff x = 1$.
3. a. $\ln(2x - 1)$ a pour dérivée $\dfrac{2}{2x - 1}$, et $\dfrac{2x}{2x - 1}$ a pour dérivée $\dfrac{2(2x - 1) - 2x \times 2}{(2x - 1)^2} = \dfrac{-2}{(2x - 1)^2}$.
      $f''(x) = \dfrac{2}{2x - 1} - \dfrac{2}{(2x - 1)^2} = \dfrac{2(2x - 1) - 2}{(2x - 1)^2} = \dfrac{4x - 4}{(2x - 1)^2} = \dfrac{4(x - 1)}{(2x - 1)^2}$
   b. $f''(x)$ est du signe de $x - 1$ : $f''$ s’annule en changeant de signe uniquement en $1$. $\mathcal{C}$ admet donc un unique point d’inflexion, d’abscisse $1$.
      $f(1) = 0$ et, d’après la question 2, c’est le seul point de $\mathcal{C}$ sur l’axe des abscisses.
4. a. Si $1 \leqslant x \leqslant 2$, alors $2x - 1 \geqslant 1$, donc $\ln(2x - 1) \geqslant 0$. Comme $x > 0$, $f(x) \geqslant 0$.
   b. Une primitive de $x \mapsto \dfrac{2}{2x - 1}$ sur $[1 \,;\, 2]$ est $x \mapsto \ln(2x - 1)$.
      $$\int_1^2 \dfrac{x^2}{2x - 1}\,\mathrm{d}x = \left[\dfrac{x^2}{4} + \dfrac{x}{4} + \dfrac{1}{8}\ln(2x - 1)\right]_1^2 = \left(1 + \dfrac{1}{2} + \dfrac{1}{8}\ln 3\right) - \left(\dfrac{1}{4} + \dfrac{1}{4}\right) = 1 + \dfrac{1}{8}\ln(3)$$
   c. $f$ est positive sur $[1 \,;\, 2]$, donc $\mathcal{A} = \displaystyle\int_1^2 x\ln(2x - 1)\,\mathrm{d}x$. On pose $u(x) = \ln(2x - 1)$ et $v'(x) = x$. Alors $u'(x) = \dfrac{2}{2x - 1}$ et $v(x) = \dfrac{x^2}{2}$.
      $$\mathcal{A} = \left[\dfrac{x^2}{2}\ln(2x - 1)\right]_1^2 - \int_1^2 \dfrac{x^2}{2x - 1}\,\mathrm{d}x = 2\ln(3) - 1 - \dfrac{1}{8}\ln(3) = \dfrac{15}{8}\ln(3) - 1$$
      L’aire est $\dfrac{15}{8}\ln(3) - 1$ unité d’aire, soit environ $1{,}06$.

**Partie C**

1. $a > 0$ et $(ax - 1)^2 > 0$ : $f_a''(x)$ est du signe de $ax - 2$. Il s’annule en changeant de signe uniquement en $\dfrac{2}{a}$, qui est bien dans $\left]\dfrac{1}{a} \,;\, +\infty\right[$.
   $\mathcal{C}_a$ admet donc un unique point d’inflexion $A_a$, d’abscisse $\dfrac{2}{a}$.
2. $f_a\left(\dfrac{2}{a}\right) = \dfrac{2}{a}\ln\left(a \times \dfrac{2}{a} - 1\right) = \dfrac{2}{a}\ln 1 = 0$. Tous les points $A_a$ ont pour ordonnée $0$ : ils sont alignés sur l’axe des abscisses.

*À revoir : chapitre 3 (limites de fonctions), chapitre 5 (convexité), chapitre 6 (logarithme), chapitre 9 (intégration par parties).*
:::

