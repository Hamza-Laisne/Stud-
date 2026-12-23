---
titre: Asie 2026, jour 1
niveau: Bac spécialité
matiere: maths
numero: 6
type: sujet
epreuve: bac
objectifs: Probabilités, suite et Python | Vrai ou faux | Droites et plans de l’espace | Fonctions trigonométriques
---

<p class="src">Baccalauréat général, épreuve de spécialité mathématiques, session 2026. Sujet recopié d’après la transcription de l’APMEP.</p>

#### Exercice Le tir à l’arc {5 points}
Un tireur à l’arc s’entraîne sur une cible dans le but d’atteindre son centre.
On modélise la situation de la façon suivante :
- au premier tir, il atteint le centre de la cible avec une probabilité de $\dfrac{1}{2}$ ;
- pour les tirs suivants, lorsqu’il a atteint le centre de la cible au tir précédent, la probabilité qu’il atteigne à nouveau le centre de la cible est $\dfrac{4}{5}$ ;
- pour les tirs suivants, lorsqu’il n’a pas atteint le centre de la cible au tir précédent, la probabilité qu’il atteigne le centre de la cible est $\dfrac{1}{3}$.

Pour tout entier naturel $n$ non nul, on considère l’évènement $T_{n}$ : « Le tireur atteint le centre de la cible au $n$-ième tir ».
On note $p_{n}=P\left(T_{n}\right)$ la probabilité que l’évènement $T_{n}$ se réalise.

1. Donner la valeur de $p_{1}$ et montrer que $p_{2}=\dfrac{17}{30}$.
2. Recopier sur la copie l’arbre de probabilité suivant et compléter les pointillés avec les probabilités qui conviennent :

   <figure class="fig"><svg viewBox="0 0 280 176" width="280" height="176" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">Tₙ₊₁</text><text x="245.0" y="71.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">Tₙ₊₁</text><line x1="245.0" y1="57.0" x2="283.4" y2="57.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="49.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">Tₙ</text><text x="245.0" y="115.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">Tₙ₊₁</text><text x="245.0" y="159.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">Tₙ₊₁</text><line x1="245.0" y1="145.0" x2="283.4" y2="145.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="137.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">Tₙ</text><line x1="119.0" y1="123.0" x2="138.2" y2="123.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="88.0" x2="113.0" y2="44.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="67.4" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">pₙ</text><line x1="14.0" y1="88.0" x2="113.0" y2="132.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="116.6" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="44.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="201.0" y="13.6" width="18" height="30" fill="#fff"/><text x="210.0" y="25.6" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="204.8" y1="28.6" x2="215.2" y2="28.6" stroke="#2F5BFF" stroke-width="1.1"/><text x="210.0" y="41.1" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">5</text><line x1="140.0" y1="44.0" x2="239.0" y2="66.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="60.3" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="132.0" x2="239.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="123.7" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="132.0" x2="239.0" y2="154.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="148.3" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text></svg></figure>


3. Montrer que pour tout entier naturel $n$ non nul :
   $$p_{n+1}=\dfrac{7}{15} p_{n}+\dfrac{1}{3}$$
4. On considère la suite $(u_n)$ définie pour tout entier naturel $n$ non nul par :
   $$u_{n}=p_{n}-\dfrac{5}{8}$$
   a. Montrer que la suite $(u_n)$ est une suite géométrique de raison $\dfrac{7}{15}$.
   b. Déterminer une expression de $u_{n}$ en fonction de $n$.
   c. En déduire une expression de $p_{n}$ en fonction de $n$.
5. Déterminer la limite de la suite $(p_{n})$ et interpréter cette limite dans le contexte de l’exercice.
6. On considère ci-dessous une fonction `seuil`, incomplète, écrite en langage Python.
   Recopier cette fonction sur la copie en complétant les pointillés afin qu’elle renvoie la plus petite valeur de l’entier $n$ telle que $p_{n}$ soit supérieure ou égale à $0{,}6$.

   ```
   def seuil():
       n = 1
       p = 0.5
       while ... :
           n = ...
           p = ...
       return ...
   ```

7. Résoudre dans $\mathbb{N}$ l’inéquation $p_{n} \geqslant 0{,}6$.

::: corrige
1. $p_1 = \dfrac{1}{2}$. D’après la formule des probabilités totales, $p_2 = \dfrac{1}{2} \times \dfrac{4}{5} + \dfrac{1}{2} \times \dfrac{1}{3} = \dfrac{2}{5} + \dfrac{1}{6} = \dfrac{17}{30}$.
2. Les branches issues d’un même nœud ont pour somme $1$ :

<figure class="fig"><svg viewBox="0 0 280 176" width="280" height="176" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">Tₙ₊₁</text><text x="245.0" y="71.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">Tₙ₊₁</text><line x1="245.0" y1="57.0" x2="283.4" y2="57.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="49.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">Tₙ</text><text x="245.0" y="115.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">Tₙ₊₁</text><text x="245.0" y="159.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">Tₙ₊₁</text><line x1="245.0" y1="145.0" x2="283.4" y2="145.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="137.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">Tₙ</text><line x1="119.0" y1="123.0" x2="138.2" y2="123.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="88.0" x2="113.0" y2="44.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="67.4" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">pₙ</text><line x1="14.0" y1="88.0" x2="113.0" y2="132.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="116.6" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">1 − pₙ</text><line x1="140.0" y1="44.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="201.0" y="13.6" width="18" height="30" fill="#fff"/><text x="210.0" y="25.6" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="204.8" y1="28.6" x2="215.2" y2="28.6" stroke="#2F5BFF" stroke-width="1.1"/><text x="210.0" y="41.1" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">5</text><line x1="140.0" y1="44.0" x2="239.0" y2="66.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="201.0" y="44.4" width="18" height="30" fill="#fff"/><text x="210.0" y="56.4" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">1</text><line x1="204.8" y1="59.4" x2="215.2" y2="59.4" stroke="#2F5BFF" stroke-width="1.1"/><text x="210.0" y="71.9" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">5</text><line x1="140.0" y1="132.0" x2="239.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="201.0" y="101.6" width="18" height="30" fill="#fff"/><text x="210.0" y="113.6" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">1</text><line x1="204.8" y1="116.6" x2="215.2" y2="116.6" stroke="#2F5BFF" stroke-width="1.1"/><text x="210.0" y="129.1" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">3</text><line x1="140.0" y1="132.0" x2="239.0" y2="154.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="201.0" y="132.4" width="18" height="30" fill="#fff"/><text x="210.0" y="144.4" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">2</text><line x1="204.8" y1="147.4" x2="215.2" y2="147.4" stroke="#2F5BFF" stroke-width="1.1"/><text x="210.0" y="159.9" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">3</text></svg></figure>


3. $T_n$ et $\overline{T_n}$ forment une partition de l’univers. D’après la formule des probabilités totales :
   $p_{n+1} = \dfrac{4}{5}p_n + \dfrac{1}{3}(1 - p_n) = \left(\dfrac{12}{15} - \dfrac{5}{15}\right)p_n + \dfrac{1}{3} = \dfrac{7}{15}p_n + \dfrac{1}{3}$
4. a. $u_{n+1} = p_{n+1} - \dfrac{5}{8} = \dfrac{7}{15}p_n + \dfrac{1}{3} - \dfrac{5}{8} = \dfrac{7}{15}p_n - \dfrac{7}{24} = \dfrac{7}{15}\left(p_n - \dfrac{5}{8}\right) = \dfrac{7}{15}u_n$
      $(u_n)$ est géométrique de raison $\dfrac{7}{15}$.
   b. $u_1 = \dfrac{1}{2} - \dfrac{5}{8} = -\dfrac{1}{8}$, donc $u_n = -\dfrac{1}{8} \times \left(\dfrac{7}{15}\right)^{n-1}$.
   c. $p_n = u_n + \dfrac{5}{8} = \dfrac{5}{8} - \dfrac{1}{8} \times \left(\dfrac{7}{15}\right)^{n-1}$
5. $0 < \dfrac{7}{15} < 1$, donc $\left(\dfrac{7}{15}\right)^{n-1}$ tend vers $0$ et $\lim\limits_{n \to +\infty} p_n = \dfrac{5}{8}$.
   Après un grand nombre de tirs, la probabilité que le tireur atteigne le centre de la cible est proche de $0{,}625$.
6. On continue tant que $p_n < 0{,}6$.
   ```
   def seuil():
       n = 1
       p = 0.5
       while p < 0.6:
           n = n + 1
           p = 7 / 15 * p + 1 / 3
       return n
   ```
7. $p_n \geqslant 0{,}6 \iff \dfrac{1}{8} \times \left(\dfrac{7}{15}\right)^{n-1} \leqslant 0{,}025 \iff \left(\dfrac{7}{15}\right)^{n-1} \leqslant 0{,}2$
   $\iff (n - 1)\ln\left(\dfrac{7}{15}\right) \leqslant \ln 0{,}2 \iff n - 1 \geqslant \dfrac{\ln 0{,}2}{\ln\left(\frac{7}{15}\right)}$, car $\ln\left(\dfrac{7}{15}\right) < 0$.
   Or $\dfrac{\ln 0{,}2}{\ln\left(\frac{7}{15}\right)} \approx 2{,}11$, donc $n - 1 \geqslant 3$. Les solutions sont les entiers $n \geqslant 4$.

*À revoir : chapitre 2 (limites de suites), chapitre 6 (logarithme), chapitre 11 (probabilités).*
:::

#### Exercice Vrai ou faux {5 points}
Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse en justifiant votre choix. Une réponse non argumentée ne sera pas prise en compte dans l’évaluation.

1. On considère la fonction $f$ définie sur l’intervalle $]1 \,;\, +\infty[$ par :
   $$f(x)=\dfrac{x-1}{\sqrt{x^{2}-1}}$$
   **Affirmation 1 :** La fonction $f$ admet pour limite $1$ en $+\infty$.
2. On considère la suite $(w_{n})$ définie par $w_{0}=1$ et pour tout entier naturel $n$ par :
   $$w_{n+1}=w_{n}+2 n+3$$
   **Affirmation 2 :** Pour tout entier naturel $n$,
   $$w_{n}=(n+1)^{2}$$
3. Soit $p$ un nombre réel tel que $0 < p < 1$.
   On considère une variable aléatoire $X$ qui suit la loi binomiale de paramètres $3$ et $p$.
   On note $P\big(X=1\big)$ la probabilité de l’évènement $(X=1)$.
   **Affirmation 3 :** $P\big(X=1\big)=3 p-6 p^{2}+3 p^{3}$.
4. On considère la suite $\left(v_{n}\right)$ définie pour tout entier naturel $n \geqslant 1$ par :
   $$v_{n}=\int_{0}^{1} \mathrm{e}^{n x} \,\mathrm{d}x$$
   **Affirmation 4 :** Pour tout entier naturel $n \geqslant 1$,
   $$v_{n}=\dfrac{\mathrm{e}^{n}}{n}$$
5. On colorie en rouge, jaune ou noir chacune des $16$ cases d’un quadrillage.
   **Affirmation 5 :** On peut réaliser $\dbinom{16}{3}$ coloriages différents.

::: corrige
1. **Affirmation 1 : vraie.** Pour $x > 1$, $x - 1 = \sqrt{x - 1} \times \sqrt{x - 1}$ et $\sqrt{x^2 - 1} = \sqrt{x - 1} \times \sqrt{x + 1}$.
   Donc $f(x) = \sqrt{\dfrac{x - 1}{x + 1}} = \sqrt{\dfrac{1 - \frac{1}{x}}{1 + \frac{1}{x}}}$. La fraction tend vers $1$, donc $\lim\limits_{x \to +\infty} f(x) = \sqrt{1} = 1$.
2. **Affirmation 2 : vraie.** On le démontre par récurrence.
   **Initialisation.** $w_0 = 1 = (0 + 1)^2$ : la propriété est vraie au rang $0$.
   **Hérédité.** On suppose que $w_n = (n + 1)^2$ pour un entier naturel $n$. Alors $w_{n+1} = n^2 + 2n + 1 + 2n + 3 = n^2 + 4n + 4 = (n + 2)^2$ : la propriété est vraie au rang $n + 1$.
   **Conclusion.** Pour tout entier naturel $n$, $w_n = (n + 1)^2$.
3. **Affirmation 3 : vraie.** $P(X = 1) = \dbinom{3}{1}p(1 - p)^2 = 3p(1 - 2p + p^2) = 3p - 6p^2 + 3p^3$
4. **Affirmation 4 : fausse.** $v_n = \left[\dfrac{\mathrm{e}^{nx}}{n}\right]_0^1 = \dfrac{\mathrm{e}^n - 1}{n}$, qui est différent de $\dfrac{\mathrm{e}^n}{n}$.
5. **Affirmation 5 : fausse.** Chaque case a $3$ couleurs possibles, indépendamment des autres : il y a $3^{16} = 43\,046\,721$ coloriages.
   Or $\dbinom{16}{3} = 560$.

*À revoir : chapitre 1 (récurrence), chapitre 3 (limites de fonctions), chapitre 9 (calcul intégral), chapitre 10 (combinatoire), chapitre 11 (loi binomiale).*
:::

#### Exercice Deux plans et une droite {5 points}
L’espace est muni d’un repère orthonormé $(O \,;\, \vec{\imath},\vec{\jmath},\vec{k})$. On considère les points suivants :
$$A(0 \,;\, 0 \,;\, 1) \,;\, \quad B(1 \,;\, 2 \,;\, 3) \,;\, \quad C(3 \,;\, 3 \,;\, 1) \,;\, \quad E(2 \,;\, -2 \,;\, 2) \,;\, \quad F(3 \,;\, 0 \,;\, 4) \quad \text{ et } \quad G(5 \,;\, 1 \,;\, 2)$$

1. a. Montrer que les points $B$, $C$ et $E$ ne sont pas alignés.
   b. Justifier que le vecteur $\overrightarrow{AF}$ est normal au plan $(BCE)$.
   c. En déduire qu’une équation cartésienne du plan $(BCE)$ est $x+z-4=0$.
2. a. Montrer que le point $G$ n’appartient pas au plan $(BCE)$.
   b. Montrer que les vecteurs $\overrightarrow{BE}$, $\overrightarrow{BC}$ et $\overrightarrow{AG}$ ne sont pas coplanaires.
   c. En déduire que la droite $(AG)$ et le plan $(BCE)$ sont sécants.

Pour la suite de l’exercice, on appellera $P$ le point d’intersection de la droite $(AG)$ et du plan $(BCE)$.

3. a. Montrer qu’une représentation paramétrique de la droite $(AG)$ est :
      $$\begin{cases} x=5 t \\ y=t \\ z=1+t \end{cases} t \in \mathbb{R}$$
   b. En déduire les coordonnées du point $P$.
   c. Montrer que le point $P$ est le milieu du segment $[EC]$.
4. Déterminer l’intersection des plans $(BCE)$ et $(ACG)$.

::: corrige
1. a. $\overrightarrow{BC}\begin{pmatrix} 2 \\ 1 \\ -2 \end{pmatrix}$ et $\overrightarrow{BE}\begin{pmatrix} 1 \\ -4 \\ -1 \end{pmatrix}$. Si $\overrightarrow{BC} = k\overrightarrow{BE}$, alors $k = 2$ d’après la première coordonnée et $k = -\dfrac{1}{4}$ d’après la deuxième : c’est impossible.
      Les vecteurs ne sont pas colinéaires : $B$, $C$ et $E$ ne sont pas alignés.
   b. $\overrightarrow{AF}\begin{pmatrix} 3 \\ 0 \\ 3 \end{pmatrix}$, donc $\overrightarrow{AF} \cdot \overrightarrow{BC} = 6 + 0 - 6 = 0$ et $\overrightarrow{AF} \cdot \overrightarrow{BE} = 3 + 0 - 3 = 0$.
      $\overrightarrow{AF}$ est orthogonal à deux vecteurs non colinéaires du plan $(BCE)$ : il est normal à ce plan.
   c. Le vecteur $\dfrac{1}{3}\overrightarrow{AF}\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$ est aussi normal au plan : une équation est $x + z + d = 0$. Avec $B(1 \,;\, 2 \,;\, 3)$, $d = -4$. Donc $x + z - 4 = 0$.
2. a. $5 + 2 - 4 = 3 \neq 0$ : $G$ n’appartient pas au plan $(BCE)$.
   b. $\overrightarrow{AG}\begin{pmatrix} 5 \\ 1 \\ 1 \end{pmatrix}$ et $\overrightarrow{AF} \cdot \overrightarrow{AG} = 15 + 0 + 3 = 18 \neq 0$.
      Si $\overrightarrow{AG}$ était une combinaison linéaire de $\overrightarrow{BE}$ et $\overrightarrow{BC}$, il serait orthogonal à $\overrightarrow{AF}$ : ce n’est pas le cas. Les trois vecteurs ne sont pas coplanaires.
   c. $\overrightarrow{AG}$ n’est pas un vecteur du plan $(BCE)$ : la droite $(AG)$ n’est pas parallèle à ce plan. Elle est donc sécante avec lui.
3. a. $(AG)$ passe par $A(0 \,;\, 0 \,;\, 1)$ et est dirigée par $\overrightarrow{AG}\begin{pmatrix} 5 \\ 1 \\ 1 \end{pmatrix}$ : on obtient bien $x = 5t$, $y = t$ et $z = 1 + t$, avec $t \in \mathbb{R}$.
   b. On remplace dans l’équation du plan : $5t + 1 + t - 4 = 0$, donc $6t = 3$ et $t = \dfrac{1}{2}$. Ainsi $P\left(\dfrac{5}{2} \,;\, \dfrac{1}{2} \,;\, \dfrac{3}{2}\right)$.
   c. Le milieu de $[EC]$ a pour coordonnées $\left(\dfrac{2 + 3}{2} \,;\, \dfrac{-2 + 3}{2} \,;\, \dfrac{2 + 1}{2}\right)$, soit $\left(\dfrac{5}{2} \,;\, \dfrac{1}{2} \,;\, \dfrac{3}{2}\right)$ : c’est bien $P$.
4. $G$ n’appartient pas à $(BCE)$ : les deux plans sont distincts. $C$ appartient aux deux plans. $P$ aussi, car il est sur $(AG)$, incluse dans $(ACG)$.
   Leur intersection est la droite $(CP)$. Comme $P$ est le milieu de $[EC]$, c’est la droite $(EC)$.

*À revoir : chapitre 14 (droites et plans), chapitre 15 (orthogonalité), chapitre 16 (représentations paramétriques et équations cartésiennes).*
:::

#### Exercice Sinus, cosinus et quotient {5 points}
1. On considère la fonction $g$ définie sur l’intervalle $[0 \,;\, 2 \pi]$ par :
   $$g(x)=x \cos (x)-\sin (x)$$
   On admet que la fonction $g$ est dérivable sur l’intervalle $[0 \,;\, 2 \pi]$ et on note $g'$ sa dérivée.
   a. Montrer que pour tout réel $x$ de l’intervalle $[0 \,;\, 2 \pi]$, on a :
      $$g'(x)=-x \sin (x)$$
   b. On donne le tableau de variations de la fonction $g$ sur l’intervalle $[0 \,;\, 2 \pi]$ ci-dessous.
      Justifier chacun des éléments qui figurent dans ce tableau de variations.

      <figure class="fig"><svg viewBox="0 0 338 132" width="338" height="132" font-family="Inter"><rect x="4" y="4" width="330" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="334.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">g</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="202.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">π</text><text x="312.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2π</text><text x="92.0" y="92.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="202.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−π</text><text x="312.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">2π</text><line x1="104.5" y1="90.5" x2="182.9" y2="112.6" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="185.8,113.4 180.4,108.9 178.9,114.4" fill="#2F5BFF"/><line x1="217.8" y1="109.1" x2="293.6" y2="66.4" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="296.2,64.9 289.3,65.5 292.1,70.5" fill="#2F5BFF"/></svg></figure>


   c. Montrer qu’il existe une unique valeur réelle $\alpha$ dans l’intervalle $[\pi \,;\, 2 \pi]$ telle que $g(\alpha)=0$.
   d. En déduire le tableau de signes de la fonction $g$ sur l’intervalle $[0 \,;\, 2 \pi]$.
2. On considère la fonction $f$ définie sur l’intervalle $]0 \,;\, 2 \pi]$ par :
   $$f(x)=\dfrac{\sin (x)}{x}$$
   On admet que la fonction $f$ est dérivable sur l’intervalle $]0 \,;\, 2 \pi]$ et on note $f'$ sa dérivée.
   a. Montrer que pour tout réel $x$ de l’intervalle $]0 \,;\, 2 \pi]$ on a :
      $$f'(x)=\dfrac{g(x)}{x^{2}}$$
   b. Étudier le signe de la fonction $f'$ sur l’intervalle $]0 \,;\, 2 \pi]$.
   c. En déduire le sens de variation de la fonction $f$ sur l’intervalle $]0 \,;\, 2 \pi]$.
   d. Déterminer la limite de $f$ en $0$. On pourra utiliser le taux d’accroissement de la fonction sinus en $0$.
3. On considère deux nombres réels $r$ et $s$ qui vérifient l’inégalité : $0<r<s<\pi$.
   Montrer que :
   $$\dfrac{r}{s}<\dfrac{\sin (r)}{\sin (s)}$$

::: corrige
1. a. $x\cos(x)$ est un produit : sa dérivée est $\cos(x) - x\sin(x)$. Donc $g'(x) = \cos(x) - x\sin(x) - \cos(x) = -x\sin(x)$.
   b. Sur $[0 \,;\, \pi]$, $x \geqslant 0$ et $\sin(x) \geqslant 0$, donc $g'(x) \leqslant 0$ : $g$ est décroissante. Sur $[\pi \,;\, 2\pi]$, $\sin(x) \leqslant 0$, donc $g'(x) \geqslant 0$ : $g$ est croissante.
      $g(0) = 0 - 0 = 0$, $g(\pi) = \pi\cos(\pi) - \sin(\pi) = -\pi$ et $g(2\pi) = 2\pi\cos(2\pi) - \sin(2\pi) = 2\pi$.
   c. Sur $[\pi \,;\, 2\pi]$, $g$ est continue et strictement croissante, car $g'$ ne s’y annule qu’en $\pi$ et en $2\pi$. $g(\pi) = -\pi < 0$ et $g(2\pi) = 2\pi > 0$. D’après le théorème des valeurs intermédiaires, il existe un unique réel $\alpha$ de $[\pi \,;\, 2\pi]$ tel que $g(\alpha) = 0$.
   d. $g(0) = 0$ et $g$ est strictement décroissante sur $[0 \,;\, \pi]$, donc $g(x) < 0$ sur $]0 \,;\, \pi]$. Sur $[\pi \,;\, 2\pi]$, $g$ est négative avant $\alpha$ et positive après.

<figure class="fig"><svg viewBox="0 0 364 72" width="364" height="72" font-family="Inter"><rect x="4" y="4" width="356" height="64" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="100.0" y1="4.0" x2="100.0" y2="68.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="360.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="52.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="120.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="230.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">α</text><text x="340.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2π</text><text x="52.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="400">g(x)</text><text x="175.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">−</text><line x1="230.0" y1="36.0" x2="230.0" y2="68.0" stroke="#C9CFDF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="5" x="230.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="285.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">+</text></svg></figure>


2. a. $f'(x) = \dfrac{\cos(x) \times x - \sin(x) \times 1}{x^2} = \dfrac{g(x)}{x^2}$
   b. $x^2 > 0$ : $f'(x)$ est du signe de $g(x)$. $f'$ est strictement négative sur $]0 \,;\, \alpha[$, nulle en $\alpha$ et strictement positive sur $]\alpha \,;\, 2\pi]$.
   c. $f$ est strictement décroissante sur $]0 \,;\, \alpha]$ et strictement croissante sur $[\alpha \,;\, 2\pi]$.
   d. $f(x) = \dfrac{\sin(x) - \sin(0)}{x - 0}$ est le taux d’accroissement de la fonction sinus entre $0$ et $x$. Sa limite en $0$ est $\sin'(0) = \cos(0) = 1$.
      Donc $\lim\limits_{x \to 0} f(x) = 1$.
3. $\alpha > \pi$, car $g(\pi) \neq 0$. $f$ est donc strictement décroissante sur $]0 \,;\, \pi[$. Comme $r < s$, $f(r) > f(s)$, c’est-à-dire $\dfrac{\sin(r)}{r} > \dfrac{\sin(s)}{s}$.
   $r > 0$ et $\sin(s) > 0$, car $0 < s < \pi$. En multipliant par $\dfrac{r}{\sin(s)} > 0$, on obtient $\dfrac{\sin(r)}{\sin(s)} > \dfrac{r}{s}$.

*À revoir : chapitre 4 (continuité), chapitre 5 (dérivation), chapitre 7 (sinus et cosinus).*
:::

