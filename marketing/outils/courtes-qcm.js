// QCM : 48 vidéos de 4 questions, 3 réponses au choix, chacune d'un seul niveau. Format validé par Hamza le 24 décembre 2026.
// Chaque question doit pouvoir se faire de tête en 5 secondes.
const N = { '6e': '6<sup>e</sup>', '5e': '5<sup>e</sup>', '4e': '4<sup>e</sup>', '3e': '3<sup>e</sup>', '2nde': '2<sup>nde</sup>', '1re': '1<sup>re</sup>', tle: 'Terminale' };
const n = (x) => `<sup>${x}</sup>`, b = (x) => `<sub>${x}</sub>`;
const C = 'Chimie'; // en tête d'une question de chimie dans une vidéo de physique-chimie
// numéro, niveau, matière (m : maths, p : physique-chimie), puis question, [A, B, C], bonne réponse (0, 1, 2), titre, explication, exemple
const T = [
  [3, '6e', 'm', [
    ['3 × 25 ?', ['65', '75', '85'], 1, '3 × 25 = 75', '25 + 25 = 50, et 50 + 25 = 75.', 'Comme 3 pièces de 25 centimes.'],
    ['45 + 28 ?', ['73', '63', '67'], 0, '45 + 28 = 73', '45 + 30 = 75, puis on enlève 2.', '63, c’est en oubliant la retenue.'],
    ['1,5 + 1,5 ?', ['2,10', '2,5', '3'], 2, '1,5 + 1,5 = 3', '0,5 + 0,5 = 1, et 1 + 1 + 1 = 3.', '1,50 € + 1,50 € = 3 €.'],
    ['1 h 30 en minutes ?', ['90 min', '130 min', '100 min'], 0, '60 + 30 = 90 min', '1 heure, c’est 60 minutes.', '130 min, c’est 2 h 10.'],
  ]],
  [13, '6e', 'm', [
    ['7 × 6 ?', ['42', '48', '36'], 0, '7 × 6 = 42', '7 × 5 = 35, et 35 + 7 = 42.', '48, c’est 8 × 6.'],
    ['Le double de 35 ?', ['60', '70', '75'], 1, '35 × 2 = 70', '30 + 30 = 60, et 5 + 5 = 10.', '60 + 10 = 70.'],
    ['0,7 + 0,5 ?', ['0,12', '1,12', '1,2'], 2, '0,7 + 0,5 = 1,2', '7 dixièmes + 5 dixièmes = 12 dixièmes.', '0,70 € + 0,50 € = 1,20 €.'],
    ['2 km en mètres ?', ['200 m', '2 000 m', '20 m'], 1, '2 km = 2 000 m', '« Kilo » veut dire mille.', '200 m, c’est 0,2 km.'],
  ]],
  [25, '6e', 'm', [
    ['81 ÷ 9 ?', ['8', '9', '7'], 1, '81 ÷ 9 = 9', 'Car 9 × 9 = 81.', '8 × 9, ça fait 72.'],
    ['Le tiers de 12 ?', ['4', '3', '6'], 0, '12 ÷ 3 = 4', 'Le tiers, c’est diviser par 3.', '6, c’est la moitié.'],
    ['6,3 × 10 ?', ['6,30', '60,3', '63'], 2, '6,3 × 10 = 63', 'Chaque chiffre vaut 10 fois plus.', '6,30, c’est toujours 6,3.'],
    ['Un angle de 90° est… ?', ['Droit', 'Aigu', 'Obtus'], 0, 'C’est un angle droit.', 'Aigu : moins de 90°.', 'Obtus : plus de 90°.'],
  ]],
  [37, '6e', 'm', [
    ['100 − 37 ?', ['73', '63', '67'], 1, '100 − 37 = 63', '100 − 30 = 70, et 70 − 7 = 63.', 'On vérifie : 63 + 37 = 100.'],
    ['10 − 2,5 ?', ['7,5', '8,5', '6,5'], 0, '10 − 2,5 = 7,5', '10 − 2 = 8, et 8 − 0,5 = 7,5.', 'Avec 10 €, on te rend 7,50 €.'],
    ['1 cm en millimètres ?', ['100 mm', '10 mm', '1 000 mm'], 1, '1 cm = 10 mm', 'Regarde ta règle : 10 petits traits.', '1 000 mm, c’est 1 mètre.'],
    ['Aire d’un carré de 3 cm ?', ['6 cm²', '12 cm²', '9 cm²'], 2, '3 × 3 = 9 cm²', 'Aire : côté × côté.', '12 cm, c’est le périmètre.'],
  ]],
  [1, '5e', 'm', [
    ['8 + 2 × 5 ?', ['50', '18', '60'], 1, '8 + 10 = 18', 'La multiplication d’abord.', '50, c’est (8 + 2) × 5.'],
    ['6 − 10 ?', ['−4', '4', '−16'], 0, '6 − 10 = −4', 'On descend sous zéro.', '4, c’est 10 − 6.'],
    ['1/2 + 1/4 ?', ['2/6', '1/8', '3/4'], 2, '2/4 + 1/4 = 3/4', 'On met au même dénominateur.', 'Une demi-pizza + un quart de pizza.'],
    ['20 % de 50 ?', ['10', '20', '25'], 0, '20 % de 50 = 10', '10 % de 50, c’est 5. Et 5 × 2 = 10.', '25, c’est 50 %.'],
  ]],
  [14, '5e', 'm', [
    ['−5 + 3 ?', ['−2', '−8', '2'], 0, '−5 + 3 = −2', 'De −5, on monte de 3.', '−8, c’est −5 − 3.'],
    ['3 × (4 + 2) ?', ['14', '18', '24'], 1, '3 × 6 = 18', 'Les parenthèses d’abord.', '14, c’est 3 × 4 + 2.'],
    ['25 % de 40 ?', ['25', '15', '10'], 2, '40 ÷ 4 = 10', '25 %, c’est le quart.', '20, ce serait la moitié.'],
    ['Les deux tiers de 12 ?', ['4', '8', '6'], 1, '2 × 4 = 8', 'Un tiers de 12, c’est 4.', 'Deux tiers, c’est le double.'],
  ]],
  [26, '5e', 'm', [
    ['−6 − 4 ?', ['−2', '10', '−10'], 2, '−6 − 4 = −10', 'De −6, on descend encore de 4.', '−2, c’est −6 + 4.'],
    ['1/10 en décimal ?', ['0,1', '1,10', '0,01'], 0, '1 ÷ 10 = 0,1', 'Un dixième, c’est 0,1.', '0,01, c’est un centième.'],
    ['Un triangle : 90°, 60° et… ?', ['40°', '30°', '50°'], 1, '180 − 150 = 30°', 'Les 3 angles font 180° au total.', '90 + 60 = 150.'],
    ['50 % de 36 ?', ['18', '16', '13'], 0, '36 ÷ 2 = 18', '50 %, c’est la moitié.', 'Car 18 + 18 = 36.'],
  ]],
  [38, '5e', 'm', [
    ['2,4 × 100 ?', ['24', '2 400', '240'], 2, '2,4 × 100 = 240', 'Chaque chiffre vaut 100 fois plus.', '24, c’est 2,4 × 10.'],
    ['4 − 7 ?', ['3', '−3', '11'], 1, '4 − 7 = −3', 'On passe sous zéro.', '3, c’est 7 − 4.'],
    ['3x, avec x = 5 ?', ['15', '35', '8'], 0, '3 × 5 = 15', '3x veut dire 3 fois x.', '8, c’est 3 + 5.'],
    ['Le plus petit ?', ['1/2', '1/3', '1/4'], 2, '1/4 est le plus petit.', 'Plus on partage, plus la part est petite.', '0,25 contre 0,33 et 0,5.'],
  ]],
  [2, '4e', 'm', [
    ['(−5)² ?', ['−25', '25', '−10'], 1, '(−5)² = 25', 'Moins par moins donne plus.', '(−5) × (−5) = 25.'],
    ['2³ × 2² ?', ['2⁵', '2⁶', '4⁵'], 0, '2³ × 2² = 2⁵', 'On additionne les exposants : 3 + 2.', '8 × 4 = 32, et 2⁵ = 32.'],
    ['√36 ?', ['18', '9', '6'], 2, '√36 = 6', 'Car 6 × 6 = 36.', '18, c’est la moitié.'],
    ['10⁴ ?', ['40', '10 000', '1 000'], 1, '10⁴ = 10 000', '4 zéros après le 1.', '40, c’est 10 × 4.'],
  ]],
  [15, '4e', 'm', [
    ['−4 × (−5) ?', ['20', '−20', '−9'], 0, '−4 × (−5) = 20', 'Moins par moins donne plus.', '−9, c’est −4 − 5.'],
    ['3(x + 2) ?', ['3x + 2', '3x + 5', '3x + 6'], 2, '3(x + 2) = 3x + 6', 'Le 3 multiplie aussi le 2.', 'Test avec x = 1 : 3 × 3 = 9.'],
    ['x + 5 = 12 ?', ['x = 17', 'x = 7', 'x = 60'], 1, 'x = 12 − 5 = 7', 'On enlève 5 des deux côtés.', 'On vérifie : 7 + 5 = 12.'],
    ['5⁴ ÷ 5² ?', ['5²', '5⁶', '5⁸'], 0, '5⁴ ÷ 5² = 5²', 'On soustrait les exposants : 4 − 2.', '625 ÷ 25 = 25.'],
  ]],
  [27, '4e', 'm', [
    ['−12 ÷ 4 ?', ['−3', '3', '−8'], 0, '−12 ÷ 4 = −3', 'Moins divisé par plus : moins.', 'On vérifie : −3 × 4 = −12.'],
    ['4x − x ?', ['4', '3x', '5x'], 1, '4x − x = 3x', 'x, c’est 1x : 4 − 1 = 3.', 'Test avec x = 2 : 8 − 2 = 6.'],
    [`10${n('−2')} ?`, ['−100', '−20', '0,01'], 2, `10${n('−2')} = 0,01`, 'C’est 1/100.', 'Exposant négatif : on prend l’inverse.'],
    ['La moyenne de 8 et 16 ?', ['12', '24', '10'], 0, '24 ÷ 2 = 12', 'On additionne, puis on divise par 2.', '12 est bien au milieu.'],
  ]],
  [39, '4e', 'm', [
    ['7² ?', ['14', '49', '42'], 1, '7² = 49', '7², c’est 7 × 7.', '14, c’est 7 × 2.'],
    ['5x × 2 ?', ['10x', '7x', '5x²'], 0, '5x × 2 = 10x', 'On multiplie les nombres : 5 × 2.', 'Test avec x = 1 : 10.'],
    ['1/2 × 1/3 ?', ['2/5', '1/5', '1/6'], 2, '1/2 × 1/3 = 1/6', 'On multiplie en haut et en bas.', 'La moitié d’un tiers, c’est un sixième.'],
    ['Côtés 3 et 4 : hypoténuse ?', ['7', '5', '25'], 1, '√25 = 5', 'Pythagore : 9 + 16 = 25.', 'Le triangle 3, 4, 5 est à connaître.'],
  ]],
  [4, '3e', 'm', [
    ['√64 ?', ['8', '32', '16'], 0, '√64 = 8', 'Car 8 × 8 = 64.', '32, c’est la moitié.'],
    ['f(x) = 2x + 1. f(3) ?', ['6', '9', '7'], 2, '2 × 3 + 1 = 7', 'On remplace x par 3.', '6, c’est en oubliant le + 1.'],
    ['3x = 21 ?', ['x = 18', 'x = 7', 'x = 63'], 1, 'x = 21 ÷ 3 = 7', 'On divise par 3 des deux côtés.', 'On vérifie : 3 × 7 = 21.'],
    ['(x + 2)² ?', ['x² + 4x + 4', 'x² + 4', '2x + 4'], 0, 'x² + 4x + 4', 'Le double produit : 2 × x × 2.', 'Test avec x = 1 : 3² = 9.'],
  ]],
  [16, '3e', 'm', [
    ['2x + 1 = 9 ?', ['x = 5', 'x = 4', 'x = 8'], 1, 'x = 4', '2x = 8, puis on divise par 2.', 'On vérifie : 2 × 4 + 1 = 9.'],
    ['Baisser de 10 % ?', ['× 0,1', '× 1,1', '× 0,9'], 2, '100 % − 10 % = 90 %', 'On paie 90 % du prix.', '50 € devient 45 €.'],
    ['Avoir 3 avec un dé ?', ['1/6', '1/3', '1/2'], 0, '1 chance sur 6', 'Une face sur six.', 'Chaque face a la même chance.'],
    ['x² = 25, x positif ?', ['12,5', '5', '50'], 1, 'x = √25 = 5', 'Car 5 × 5 = 25.', 'L’autre solution est −5.'],
  ]],
  [28, '3e', 'm', [
    ['(x + 4)(x − 4) ?', ['x² + 16', 'x² − 8', 'x² − 16'], 2, 'x² − 16', '(a + b)(a − b) = a² − b².', 'Ici, 4² = 16.'],
    ['√5 × √5 ?', ['5', '25', '10'], 0, '√5 × √5 = 5', 'C’est la définition de la racine.', 'Pareil : √7 × √7 = 7.'],
    ['Côté × 2 : l’aire du carré ?', ['× 2', '× 4', '× 8'], 1, 'L’aire est × 4.', '2 × 2 = 4.', 'Carré de 1 : aire 1. Carré de 2 : aire 4.'],
    ['Un nombre pair avec un dé ?', ['1/6', '1/3', '1/2'], 2, '3 chances sur 6', '2, 4 et 6 : trois faces.', '3/6 = 1/2'],
  ]],
  [40, '3e', 'm', [
    ['Opposé ÷ hypoténuse ?', ['Sinus', 'Cosinus', 'Tangente'], 0, 'C’est le sinus.', 'SOH : Sinus = Opposé ÷ Hypoténuse.', 'CAH : cosinus. TOA : tangente.'],
    ['f(x) = 5x. f(−2) ?', ['10', '−10', '3'], 1, '5 × (−2) = −10', 'On remplace x par −2.', 'Plus par moins donne moins.'],
    ['−3x + 5x ?', ['−8x', '−2x', '2x'], 2, '−3x + 5x = 2x', '−3 + 5 = 2.', 'Test avec x = 1 : 2.'],
    ['Augmenter de 50 % ?', ['× 0,5', '× 1,5', '× 50'], 1, '100 % + 50 % = 150 %', '150 %, c’est 1,5.', '20 € devient 30 €.'],
  ]],
  [5, '2nde', 'm', [
    ['|−7| ?', ['−7', '7', '0'], 1, '|−7| = 7', 'C’est la distance à 0.', 'Une valeur absolue n’est jamais négative.'],
    ['√9 + √16 ?', ['7', '5', '25'], 0, '3 + 4 = 7', 'On calcule chaque racine.', '5, ce serait √25.'],
    ['f(x) = x − 4. f(1) ?', ['3', '5', '−3'], 2, '1 − 4 = −3', 'On remplace x par 1.', '3, c’est 4 − 1.'],
    ['La pente de y = −x + 3 ?', ['3', '−1', '1'], 1, 'La pente est −1.', '−x, c’est −1 × x.', '3, c’est l’ordonnée à l’origine.'],
  ]],
  [17, '2nde', 'm', [
    ['x ≥ 2, c’est… ?', ['[2 ; +∞[', ']−∞ ; 2]', '[0 ; 2]'], 0, '[2 ; +∞[', 'Tous les nombres à partir de 2.', '2 est compris : crochet fermé.'],
    ['2x + 3 = 0 ?', ['x = 1,5', 'x = −1,5', 'x = −5'], 1, 'x = −3/2 = −1,5', '2x = −3, puis on divise par 2.', 'On vérifie : −3 + 3 = 0.'],
    ['(x − 1)² ?', ['x² − 1', 'x² + 1', 'x² − 2x + 1'], 2, 'x² − 2x + 1', '(a − b)² = a² − 2ab + b².', 'Test avec x = 1 : 0.'],
    ['√2 × √8 ?', ['4', '√10', '16'], 0, '√16 = 4', '√a × √b = √(a × b).', '2 × 8 = 16.'],
  ]],
  [29, '2nde', 'm', [
    ['Au milieu de 2 et 8 ?', ['5', '6', '3'], 0, '(2 + 8) ÷ 2 = 5', 'On additionne, puis on divise par 2.', '5 est à 3 de chaque côté.'],
    ['a³ × a² ?', ['a⁶', 'a', 'a⁵'], 2, 'a³ × a² = a⁵', 'On additionne les exposants : 3 + 2.', 'a⁶, c’est (a³)².'],
    ['x² = −1 : solutions réelles ?', ['Deux', 'Aucune', 'Une'], 1, 'Aucune solution réelle', 'Un carré n’est jamais négatif.', 'x² = 1 en a deux : 1 et −1.'],
    ['La courbe de f(x) = 3 ?', ['Une parabole', 'Une droite', 'Un cercle'], 1, 'Une droite horizontale', 'f vaut toujours 3.', 'C’est une fonction constante.'],
  ]],
  [41, '2nde', 'm', [
    ['(x + 5)(x − 5) ?', ['x² − 25', 'x² + 25', 'x² − 10'], 0, 'x² − 25', '(a + b)(a − b) = a² − b².', 'Ici, 5² = 25.'],
    ['√20 est entre… ?', ['3 et 4', '4 et 5', '5 et 6'], 1, 'Entre 4 et 5', '4² = 16 et 5² = 25.', '√20 ≈ 4,47'],
    ['Augmenter de 5 % ?', ['× 1,5', '× 0,05', '× 1,05'], 2, '100 % + 5 % = 105 %', '105 %, c’est 1,05.', '× 1,5, c’est + 50 %.'],
    ['2x − 6 = 0 ?', ['x = −3', 'x = 3', 'x = 6'], 1, 'x = 6 ÷ 2 = 3', '2x = 6.', 'On vérifie : 6 − 6 = 0.'],
  ]],
  [6, '1re', 'm', [
    ['La dérivée de x⁴ ?', ['4x³', 'x³', '4x⁴'], 0, '(x⁴)′ = 4x³', 'L’exposant passe devant.', 'Puis il baisse de 1.'],
    ['3, 5, 7… Le suivant ?', ['8', '9', '10'], 1, '7 + 2 = 9', 'On ajoute 2 à chaque fois.', 'Suite arithmétique de raison 2.'],
    ['cos(π/2) ?', ['−1', '1', '0'], 2, 'cos(π/2) = 0', 'Un quart de tour : on est tout en haut.', '1, c’est sin(π/2).'],
    ['e² × e³ ?', ['e⁶', 'e⁵', '2e⁵'], 1, 'e² × e³ = e⁵', 'On additionne les exposants : 2 + 3.', 'Comme avec les puissances de 10.'],
  ]],
  [18, '1re', 'm', [
    ['La dérivée de 3x² ?', ['3x', '6', '6x'], 2, '3 × 2x = 6x', 'La dérivée de x², c’est 2x.', 'Le 3 reste devant.'],
    ['sin(π/2) ?', ['1', '0', '−1'], 0, 'sin(π/2) = 1', 'Tout en haut du cercle.', '0, c’est cos(π/2).'],
    ['5, 10, 20… Le suivant ?', ['25', '40', '30'], 1, '20 × 2 = 40', 'On multiplie par 2 à chaque fois.', 'Suite géométrique de raison 2.'],
    ['Le nombre e, environ ?', ['2,72', '3,14', '1,41'], 0, 'e ≈ 2,718', 'C’est la valeur de exp(1).', '3,14, c’est π. Et 1,41, c’est √2.'],
  ]],
  [30, '1re', 'm', [
    ['Δ = 0 : combien de racines ?', ['0', '1', '2'], 1, 'Une seule racine', 'x = −b ÷ (2a).', 'Δ > 0 : deux. Δ < 0 : aucune réelle.'],
    [`La dérivée de e${n('2x')} ?`, [`2e${n('2x')}`, `e${n('2x')}`, `2xe${n('2x')}`], 0, `(e${n('2x')})′ = 2e${n('2x')}`, 'Le 2 passe devant.', `(e${n('ax')})′ = a e${n('ax')}`],
    ['1 + 2 + 3 + 4 ?', ['9', '24', '10'], 2, '1 + 2 + 3 + 4 = 10', '(4 × 5) ÷ 2 = 10.', 'Formule : n(n + 1) ÷ 2.'],
    ['P(A) = 0,3. P(non A) ?', ['0,3', '0,7', '1,3'], 1, '1 − 0,3 = 0,7', 'Les deux font 1 au total.', '30 % et 70 %.'],
  ]],
  [42, '1re', 'm', [
    ['La dérivée de x² + 5 ?', ['2x + 5', '2x', 'x²'], 1, '(x² + 5)′ = 2x', 'La dérivée d’une constante est 0.', 'Le 5 disparaît.'],
    ['f′ < 0 : f est… ?', ['Décroissante', 'Croissante', 'Constante'], 0, 'Elle est décroissante.', 'Sur un intervalle.', 'f′ > 0 : f est croissante.'],
    ['2, 6, 18… On multiplie par ?', ['4', '2', '3'], 2, 'La raison est 3.', '2 × 3 = 6, et 6 × 3 = 18.', 'Le terme suivant : 54.'],
    ['(x − 2)(x + 3) = 0 ?', ['2 et −3', '−2 et 3', '2 et 3'], 0, 'x = 2 ou x = −3', 'Un produit nul a un facteur nul.', 'x − 2 = 0 ou x + 3 = 0.'],
  ]],
  [7, 'tle', 'm', [
    ['ln(1) ?', ['1', '0', 'e'], 1, 'ln(1) = 0', 'Car e⁰ = 1.', '1, c’est ln(e).'],
    ['ln(e³) ?', ['3', 'e³', '1/3'], 0, 'ln(e³) = 3', 'ln et exp s’annulent.', 'ln(eⁿ) = n'],
    [`Limite de e${n('−x')} en +∞ ?`, ['1', '+∞', '0'], 2, 'La limite est 0.', `e${n('−x')} = 1/e${n('x')}`, `e${n('x')} devient immense.`],
    ['Une primitive de cos(x) ?', ['−sin(x)', 'sin(x)', '−cos(x)'], 1, '(sin(x))′ = cos(x)', 'On vérifie en dérivant.', '−sin(x), c’est la dérivée de cos(x).'],
  ]],
  [19, 'tle', 'm', [
    [`e${n('ln(5)')} ?`, ['5', 'e⁵', 'ln(5)'], 0, `e${n('ln(5)')} = 5`, 'exp et ln s’annulent.', 'Vrai pour tout nombre positif.'],
    ['La dérivée de sin(x) ?', ['−cos(x)', '−sin(x)', 'cos(x)'], 2, '(sin(x))′ = cos(x)', 'À savoir par cœur.', 'Et (cos(x))′ = −sin(x).'],
    ['Factorielle 4 ?', ['16', '24', '10'], 1, '4 × 3 × 2 × 1 = 24', 'On l’écrit 4!', '16, c’est 4².'],
    ['ln(6) − ln(2) ?', ['ln(3)', 'ln(4)', 'ln(12)'], 0, 'ln(6 ÷ 2) = ln(3)', 'ln(a) − ln(b) = ln(a ÷ b).', 'On divise, on ne soustrait pas.'],
  ]],
  [31, 'tle', 'm', [
    ['Limite de ln(x) en +∞ ?', ['0', '1', '+∞'], 2, '+∞', 'Elle monte lentement, mais sans limite.', 'En 0, sa limite est −∞.'],
    ['Une primitive de 1/x (x > 0) ?', ['ln(x)', '−1/x²', 'x'], 0, '(ln(x))′ = 1/x', 'On vérifie en dérivant.', '−1/x², c’est la dérivée de 1/x.'],
    ['ln(8) ?', ['4 ln(2)', '3 ln(2)', '8 ln(2)'], 1, 'ln(2³) = 3 ln(2)', '8 = 2 × 2 × 2.', 'ln(aⁿ) = n ln(a)'],
    ['1 parmi 5 ?', ['1', '10', '5'], 2, '5 choix possibles', 'On choisit un élément sur cinq.', '10, c’est 2 parmi 5.'],
  ]],
  [43, 'tle', 'm', [
    ['La dérivée de ln(x) ?', ['1/x', 'x', `e${n('x')}`], 0, '(ln(x))′ = 1/x', 'Pour x > 0.', 'À savoir par cœur.'],
    ['Limite de 1/x² en +∞ ?', ['+∞', '0', '1'], 1, 'La limite est 0.', 'Pour x = 100 : 0,0001.', 'Plus x grandit, plus c’est petit.'],
    [`e${n('x')} = 1 ?`, ['x = 1', 'x = e', 'x = 0'], 2, 'x = 0', 'Car e⁰ = 1.', 'Ou bien : x = ln(1) = 0.'],
    ['Intégrale de 2x, de 0 à 1 ?', ['2', '1', '0'], 1, '1² − 0² = 1', 'Une primitive de 2x, c’est x².', 'C’est l’aire d’un triangle : 1 × 2 ÷ 2.'],
  ]],
  [8, '4e', 'p', [
    ['120 km en 2 h ?', ['60 km/h', '240 km/h', '122 km/h'], 0, '120 ÷ 2 = 60 km/h', 'Vitesse = distance ÷ durée.', 'En 1 h, on fait 60 km.'],
    ['La masse de 1 L d’eau ?', ['100 g', '1 kg', '10 kg'], 1, '1 kg', 'Donc 1 000 grammes.', 'Une bouteille de 1,5 L : 1,5 kg d’eau.'],
    ['L’unité de la tension ?', ['Watt', 'Ampère', 'Volt'], 2, 'Le volt (V)', 'L’ampère, c’est pour l’intensité.', 'Une prise électrique : 230 V.'],
    [C, 'Le symbole du carbone ?', ['Ca', 'C', 'Co'], 1, 'C', 'Ca, c’est le calcium.', 'Co, c’est le cobalt.'],
  ]],
  [20, '4e', 'p', [
    ['10 Ω et 2 A : la tension ?', ['5 V', '12 V', '20 V'], 2, '10 × 2 = 20 V', 'Loi d’Ohm : U = R × I.', 'On multiplie.'],
    [C, 'L’eau devient vapeur ?', ['Fusion', 'Vaporisation', 'Solidification'], 1, 'C’est la vaporisation.', 'De liquide à gaz.', 'L’inverse : la liquéfaction.'],
    [C, 'Un pH de 7 ?', ['Neutre', 'Acide', 'Basique'], 0, 'C’est neutre.', 'Comme l’eau pure à 25 °C.', 'Moins de 7 : acide. Plus : basique.'],
    ['Notre étoile ?', ['Mars', 'La Lune', 'Le Soleil'], 2, 'Le Soleil', 'Il produit sa propre lumière.', 'Mars est une planète.'],
  ]],
  [32, '4e', 'p', [
    [C, `H${b(2)}O : combien d’atomes ?`, ['2', '3', '1'], 1, '2 + 1 = 3 atomes', '2 d’hydrogène, 1 d’oxygène.', 'Sans petit chiffre, il y en a un seul.'],
    ['Pour mesurer une intensité ?', ['Ampèremètre', 'Voltmètre', 'Balance'], 0, 'Un ampèremètre', 'On le branche en série.', 'Le voltmètre mesure la tension.'],
    ['1 m³ en litres ?', ['10 L', '100 L', '1 000 L'], 2, '1 m³ = 1 000 L', 'Un cube de 1 m de côté.', 'Il pèse 1 tonne, rempli d’eau.'],
    [C, 'L’eau devient glace ?', ['Solidification', 'Fusion', 'Vaporisation'], 0, 'C’est la solidification.', 'De liquide à solide.', 'L’inverse : la fusion.'],
  ]],
  [44, '4e', 'p', [
    [C, 'Le symbole de l’oxygène ?', ['Ox', 'O', 'Or'], 1, 'O', 'Une seule lettre, en majuscule.', 'L’or, c’est Au.'],
    ['L’unité de la vitesse ?', ['km/h', 'km', 'h'], 0, 'km/h', 'Une distance divisée par une durée.', 'On utilise aussi le m/s.'],
    ['300 km en 3 h ?', ['900 km/h', '103 km/h', '100 km/h'], 2, '300 ÷ 3 = 100 km/h', 'Vitesse = distance ÷ durée.', 'En 1 h, on fait 100 km.'],
    ['La Terre tourne sur elle en… ?', ['24 h', '365 jours', '1 h'], 0, 'Environ 24 h', 'C’est ce qui donne le jour et la nuit.', '365 jours : le tour du Soleil.'],
  ]],
  [9, '3e', 'p', [
    ['Le poids de 2 kg sur Terre ?', ['Environ 2 N', 'Environ 20 N', 'Environ 200 N'], 1, 'Environ 20 N', 'P = m × g, avec g ≈ 9,8 N/kg.', 'On multiplie par 10 environ.'],
    ['10 V et 2 A : la puissance ?', ['20 W', '5 W', '12 W'], 0, '10 × 2 = 20 W', 'P = U × I', 'Des volts fois des ampères : des watts.'],
    [C, `Na${n('+')} a perdu… ?`, ['1 proton', '1 neutron', '1 électron'], 2, '1 électron', 'Il a donc une charge + en trop.', 'Le noyau, lui, ne change pas.'],
    ['L’unité de l’énergie ?', ['Watt', 'Joule', 'Newton'], 1, 'Le joule (J)', 'Le watt, c’est pour la puissance.', 'Le newton, c’est pour les forces.'],
  ]],
  [21, '3e', 'p', [
    [C, 'Dans le noyau ?', ['Des électrons', 'Des protons', 'Des molécules'], 1, 'Des protons', 'Et aussi des neutrons.', 'Les électrons sont autour.'],
    ['Vitesse × 2 : énergie cinétique ?', ['× 4', '× 2', '× 8'], 0, 'Elle est × 4.', 'Elle dépend de v² : 2² = 4.', 'E = ½ × m × v²'],
    [C, 'Une solution de pH 3 ?', ['Basique', 'Neutre', 'Acide'], 2, 'Elle est acide.', 'Le pH est plus petit que 7.', 'Le vinaigre : entre 2 et 3.'],
    ['1 kW en watts ?', ['1 000 W', '100 W', '10 W'], 0, '1 kW = 1 000 W', '« Kilo » veut dire mille.', 'Un four : environ 2 kW.'],
  ]],
  [33, '3e', 'p', [
    ['90 km/h pendant 2 h ?', ['45 km', '180 km', '92 km'], 1, '90 × 2 = 180 km', 'Distance = vitesse × durée.', '45, c’est en divisant.'],
    [C, 'Un ion négatif a… ?', ['Gagné des électrons', 'Perdu des électrons', 'Perdu des protons'], 0, 'Gagné des électrons', 'L’électron a une charge négative.', `Exemple : Cl${n('−')} a gagné 1 électron.`],
    ['La gravité sur la Lune ?', ['Plus forte', 'Nulle', 'Plus faible'], 2, 'Plus faible', 'Environ 6 fois plus faible que sur Terre.', 'On y saute donc plus haut.'],
    ['1 000 W pendant 2 h ?', ['500 Wh', '2 kWh', '20 kWh'], 1, '1 kW × 2 h = 2 kWh', 'E = P × t', '1 000 W, c’est 1 kW.'],
  ]],
  [45, '3e', 'p', [
    ['La masse d’un atome est… ?', ['Dans le noyau', 'Autour du noyau', 'Dans les électrons'], 0, 'Dans le noyau', 'Presque toute la masse y est.', 'Les électrons sont très légers.'],
    ['10 g pour 5 mL ?', ['50 g/mL', '0,5 g/mL', '2 g/mL'], 2, '10 ÷ 5 = 2 g/mL', 'Masse volumique = masse ÷ volume.', 'L’eau : 1 g/mL.'],
    [C, 'Le symbole du chlore ?', ['Ch', 'Cl', 'Co'], 1, 'Cl', 'On le trouve dans le sel : NaCl.', 'Co, c’est le cobalt.'],
    ['L’unité d’une force ?', ['Newton', 'Joule', 'Kilogramme'], 0, 'Le newton (N)', 'Le poids est une force.', 'Le joule, c’est pour l’énergie.'],
  ]],
  [10, '2nde', 'p', [
    [C, '10 g dans 0,5 L ?', ['5 g/L', '20 g/L', '10,5 g/L'], 1, '10 ÷ 0,5 = 20 g/L', 'Concentration = masse ÷ volume.', '10 g dans un demi-litre : 20 g dans 1 L.'],
    ['Période 0,5 s : fréquence ?', ['2 Hz', '0,5 Hz', '5 Hz'], 0, '1 ÷ 0,5 = 2 Hz', 'f = 1 ÷ T', '2 fois par seconde.'],
    [C, 'Atome, Z = 6 : électrons ?', ['12', '3', '6'], 2, '6 électrons', 'Un atome est neutre.', 'Autant d’électrons que de protons.'],
    ['Le son dans l’air ?', ['340 km/s', '340 m/s', '34 m/s'], 1, 'Environ 340 m/s', 'Donc 1 km en 3 secondes environ.', 'La lumière : 300 000 km/s.'],
  ]],
  [22, '2nde', 'p', [
    [C, 'A = 16, Z = 8 : neutrons ?', ['8', '16', '24'], 0, '16 − 8 = 8 neutrons', 'A : protons + neutrons.', 'Z : protons seulement.'],
    ['100 m en 10 s ?', ['1 000 m/s', '10 m/s', '1 m/s'], 1, '100 ÷ 10 = 10 m/s', 'Vitesse = distance ÷ durée.', 'C’est 36 km/h.'],
    [C, '20 g/L, dilué 10 fois ?', ['200 g/L', '10 g/L', '2 g/L'], 2, '20 ÷ 10 = 2 g/L', 'On divise la concentration par 10.', 'La masse de soluté ne change pas.'],
    ['L’indice de l’air ?', ['Environ 1', 'Environ 1,3', 'Environ 1,5'], 0, 'Environ 1', 'L’eau : 1,33.', 'Le verre : environ 1,5.'],
  ]],
  [34, '2nde', 'p', [
    [C, 'Un gaz noble ?', ['L’oxygène', 'L’hélium', 'L’azote'], 1, 'L’hélium', 'Comme le néon et l’argon.', 'Ils ne réagissent presque pas.'],
    ['Le poids de 5 kg sur Terre ?', ['Environ 50 N', 'Environ 5 N', 'Environ 500 N'], 0, 'Environ 50 N', 'P = m × g, avec g ≈ 9,8 N/kg.', 'On multiplie par 10 environ.'],
    [C, 'Sel dans l’eau : le sel est… ?', ['Le solvant', 'La solution', 'Le soluté'], 2, 'C’est le soluté.', 'Le solvant, c’est l’eau.', 'Les deux ensemble : la solution.'],
    ['Fréquence × 2 : la période ?', ['× 2', '÷ 2', 'Inchangée'], 1, 'Elle est divisée par 2.', 'T = 1 ÷ f', 'Plus fréquent, donc plus court.'],
  ]],
  [46, '2nde', 'p', [
    [C, 'La masse de 2 L d’eau ?', ['2 kg', '200 g', '20 kg'], 0, 'Environ 2 kg', 'La masse volumique de l’eau : 1 kg/L.', '1 L d’eau : 1 kg.'],
    [C, 'L’ion chlorure ?', [`Cl${n('+')}`, 'Cl', `Cl${n('−')}`], 2, `Cl${n('−')}`, 'Il a gagné 1 électron.', `Avec Na${n('+')}, il forme le sel.`],
    ['1 ms en secondes ?', ['0,01 s', '0,001 s', '1 000 s'], 1, '1 ms = 0,001 s', '« Milli » : un millième.', '1 000 ms font 1 seconde.'],
    ['Dévié en entrant dans l’eau ?', ['Réfraction', 'Réflexion', 'Diffusion'], 0, 'C’est la réfraction.', 'La lumière change de direction.', 'Réflexion : elle rebondit.'],
  ]],
  [11, '1re', 'p', [
    ['10 N sur 5 m : le travail ?', ['2 J', '50 J', '15 J'], 1, '10 × 5 = 50 J', 'W = F × d, force dans le sens du trajet.', 'Des newtons fois des mètres : des joules.'],
    [C, '36 g, à 18 g/mol ?', ['2 mol', '18 mol', '0,5 mol'], 0, '36 ÷ 18 = 2 mol', 'n = m ÷ M', '18 g/mol, c’est l’eau.'],
    ['λ = 2 m, f = 50 Hz : v ?', ['25 m/s', '52 m/s', '100 m/s'], 2, '2 × 50 = 100 m/s', 'v = λ × f', '50 vagues de 2 m par seconde.'],
    [C, 'Un oxydant, les électrons ?', ['Il les perd', 'Il les capte', 'Il les partage'], 1, 'Il les capte.', 'Le réducteur, lui, les cède.', 'C’est l’échange d’une oxydoréduction.'],
  ]],
  [23, '1re', 'p', [
    ['Vitesse × 3 : énergie cinétique ?', ['× 9', '× 3', '× 6'], 0, 'Elle est × 9.', 'Elle dépend de v² : 3² = 9.', 'E = ½ × m × v²'],
    [C, '1 mol dans 2 L ?', ['2 mol/L', '3 mol/L', '0,5 mol/L'], 2, '1 ÷ 2 = 0,5 mol/L', 'C = n ÷ V', 'Dans chaque litre : une demi-mole.'],
    ['12 V et 2 A : la puissance ?', ['6 W', '24 W', '14 W'], 1, '12 × 2 = 24 W', 'P = U × I', '6, c’est en divisant.'],
    [C, 'Une oxydation ?', ['Perte d’électrons', 'Gain d’électrons', 'Perte de protons'], 0, 'Une perte d’électrons', 'Une réduction : un gain d’électrons.', 'Les deux vont toujours ensemble.'],
  ]],
  [35, '1re', 'p', [
    ['Sans frottement, Em est… ?', ['Croissante', 'Constante', 'Nulle'], 1, 'Elle est constante.', 'L’énergie mécanique se conserve.', 'Em = Ec + Epp'],
    [C, 'Le groupe –OH ?', ['Un alcool', 'Une cétone', 'Un aldéhyde'], 0, 'Un alcool', 'Exemple : l’éthanol.', 'Son nom finit par « -ol ».'],
    ['Une onde de 700 nm ?', ['Bleue', 'Verte', 'Rouge'], 2, 'Rouge', 'Le visible va d’environ 400 à 800 nm.', 'Le bleu : vers 450 nm.'],
    [C, '0,2 mol dans 1 L ?', ['2 mol/L', '0,2 mol/L', '0,02 mol/L'], 1, '0,2 ÷ 1 = 0,2 mol/L', 'C = n ÷ V', 'Dans 1 L, c’est direct.'],
  ]],
  [47, '1re', 'p', [
    ['Masse × 2 : énergie cinétique ?', ['× 2', '× 4', 'Inchangée'], 0, 'Elle est × 2.', 'E = ½ × m × v²', 'Avec la vitesse, ce serait × 4.'],
    ['La lumière la plus énergétique ?', ['Rouge', 'Jaune', 'Bleue'], 2, 'La bleue', 'Longueur d’onde plus courte.', 'E = h × c ÷ λ'],
    [C, `CH${b(4)} ?`, ['L’éthane', 'Le méthane', 'Le propane'], 1, 'Le méthane', 'Un seul atome de carbone.', 'L’éthane en a 2, le propane 3.'],
    ['Hauteur × 2 : Epp ?', ['× 2', '× 4', '÷ 2'], 0, 'Elle est × 2.', 'Epp = m × g × h', 'Avec le zéro pris au sol.'],
  ]],
  [12, 'tle', 'p', [
    ['10 N sur 2 kg : a ?', ['20 m/s²', '5 m/s²', '12 m/s²'], 1, '10 ÷ 2 = 5 m/s²', 'F = m × a', 'Donc a = F ÷ m.'],
    [C, `[H${b(3)}O${n('+')}] = 10${n('−3')} mol/L : pH ?`, ['3', '−3', '0,001'], 0, 'pH = 3', 'pH = −log[H₃O⁺]', 'On lit l’exposant, sans le signe.'],
    ['Accélération nulle : vitesse ?', ['Nulle', 'Croissante', 'Constante'], 2, 'Elle est constante.', 'La vitesse ne change plus.', 'Elle peut très bien ne pas être nulle.'],
    ['Après 1 demi-vie, il reste ?', ['1/4', '1/2', '0'], 1, 'La moitié', 'C’est la définition de la demi-vie.', 'Après deux : 1/4.'],
  ]],
  [24, 'tle', 'p', [
    ['Après 2 demi-vies, il reste ?', ['1/4', '1/2', '0'], 0, '1/2 × 1/2 = 1/4', 'On divise par 2, deux fois.', 'Après trois : 1/8.'],
    [C, `Un acide, avec H${n('+')} ?`, ['Il le capte', 'Il le cède', 'Il le détruit'], 1, 'Il le cède.', 'La base, elle, le capte.', 'C’est la définition de Brönsted.'],
    ['La constante de temps RC ?', ['R ÷ C', 'R + C', 'R × C'], 2, 'τ = R × C', 'Des ohms fois des farads : des secondes.', 'Après 5 τ, c’est presque chargé.'],
    [C, 'Un catalyseur ?', ['Il accélère', 'Il ralentit', 'Il arrête'], 0, 'Il accélère la réaction.', 'Il n’est pas consommé au bilan.', 'Les enzymes en sont.'],
  ]],
  [36, 'tle', 'p', [
    ['Chute libre : l’accélération ?', ['g', 'v', '0'], 0, 'a = g', 'Environ 9,8 m/s², vers le bas.', 'Elle ne dépend pas de la masse.'],
    [C, `pH 4 : [H${b(3)}O${n('+')}] en mol/L ?`, ['10⁴', '4', `10${n('−4')}`], 2, `10${n('−4')} mol/L`, `[H${b(3)}O${n('+')}] = 10${n('−pH')}`, 'pH plus petit : plus concentré.'],
    ['Une particule α ?', ['Un électron', 'Un noyau d’hélium', 'Un proton'], 1, 'Un noyau d’hélium', '2 protons et 2 neutrons.', 'L’électron, c’est β⁻.'],
    ['Fente plus fine : la tache ?', ['Plus large', 'Plus étroite', 'Inchangée'], 0, 'Elle est plus large.', 'Plus la fente est fine, plus ça diffracte.', 'θ = λ ÷ a'],
  ]],
  [48, 'tle', 'p', [
    [C, 'Acide fort dans l’eau ?', ['Réagit totalement', 'Réagit en partie', 'Ne réagit pas'], 0, 'Il réagit totalement.', 'Un acide faible : en partie.', 'Exemple : l’acide chlorhydrique.'],
    [`La radioactivité β${n('−')} émet ?`, ['Un proton', 'Un électron', 'Un neutron'], 1, 'Un électron', 'Un neutron se change en proton.', 'Et un antineutrino part aussi.'],
    ['La lumière dans le vide ?', ['3 × 10⁵ m/s', '3 × 10⁶ m/s', '3 × 10⁸ m/s'], 2, '3 × 10⁸ m/s', 'Soit 300 000 km/s.', '3 × 10⁵, c’est en km/s.'],
    ['1 A pendant 10 s ?', ['10 C', '0,1 C', '1 C'], 0, '1 × 10 = 10 C', 'Q = I × t', 'Ampères × secondes = coulombs.'],
  ]],
];
const vus = {};
exports.QCM = T.sort((x, y) => x[0] - y[0]).map(([num, niv, mat, qs]) => { const k = niv + mat; vus[k] = (vus[k] || 0) + 1;
  return [`video-${String(num).padStart(2, '0')}-${mat === 'm' ? 'defis' : 'pc'}-${niv}${vus[k] > 1 ? `-${vus[k]}` : ''}`, mat === 'm' ? 'Maths' : 'Physique', N[niv], qs]; });
