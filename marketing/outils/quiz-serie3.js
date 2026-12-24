// Troisième série de quiz : 24 vidéos, 96 questions. Mêmes voix que les précédentes.
// q(calcul, réponses, bonne réponse, règle, calcul détaillé, piège, énoncé)
const p = (n) => `<sup>${n}</sup>`, b = (n) => `<sub>${n}</sub>`;
const ins = (t) => t.replace(/ /g, '&nbsp;');
const q = (c, r, ok, regle, det, piege, enonce) => [ins(c), r, ok, `<b>${regle}</b><br>${det}`, piege, ...(enonce ? [enonce] : [])];
module.exports = [
  ['6e', 'm', [
    q('0,7 + 0,5', ['0,12', '1,2', '1,12'], 1, '7 dixièmes + 5 dixièmes = 12 dixièmes.', '0,7 + 0,5 = 1,2.', '0,12 oublie la retenue.'),
    q('1/5 de 35', ['7', '5', '30'], 0, 'On divise par 5.', '35 ÷ 5 = 7.', '30, c’est 35 − 5.'),
    q('4,2 ÷ 10', ['42', '4,02', '0,42'], 2, 'Chaque chiffre devient 10 fois plus petit.', '4,2 ÷ 10 = 0,42.', '42, c’est en multipliant.'),
    q('P', ['15 cm', '16 cm', '8 cm'], 1, '2 × (longueur + largeur).', '2 × (5 + 3) = 16 cm.', '15, c’est l’aire en cm².', 'Rectangle de 5 cm sur 3 cm. Périmètre ?'),
  ]],
  ['5e', 'm', [
    q('−6 − 4', ['−2', '−10', '10'], 1, 'On part de −6 et on recule de 4.', '−6 − 4 = −10.', '−2, c’est −6 + 4.'),
    q('12 − (5 − 2)', ['5', '15', '9'], 2, 'Les parenthèses d’abord.', '5 − 2 = 3, puis 12 − 3 = 9.', 'Ceux qui oublient les parenthèses trouvent 5.'),
    q('3/5', ['60 %', '35 %', '53 %'], 0, 'On met sur 100.', '3/5 = 60/100 = 60 %.', '35 % recopie les chiffres.', 'En pourcentage, ça donne…'),
    q('Angle', ['110°', '70°', '80°'], 1, 'La somme des angles vaut 180°.', '180 − 50 − 60 = 70°.', '110°, c’est la somme des deux autres.', 'Triangle : 50° et 60°. Le dernier angle ?'),
  ]],
  ['4e', 'm', [
    q('(−2)³', ['−8', '8', '−6'], 0, 'Trois facteurs négatifs : c’est négatif.', '(−2) × (−2) × (−2) = −8.', '−6, c’est −2 × 3.'),
    q('3/4 ÷ 1/2', ['3/8', '3/2', '2/3'], 1, 'Diviser, c’est multiplier par l’inverse.', '3/4 × 2 = 6/4 = 3/2.', '3/8, c’est en multipliant par 1/2.'),
    q('3x + 7', ['13', '−13', '1'], 2, 'On remplace x par −2.', '3 × (−2) + 7 = −6 + 7 = 1.', '13 oublie le signe moins.', 'Pour x = −2'),
    q('h', ['14', '10', '100'], 1, 'Pythagore : h² = 6² + 8².', '36 + 64 = 100, et √100 = 10.', '14, c’est 6 + 8.', 'Triangle rectangle : 6 et 8. Hypoténuse ?'),
  ]],
  ['3e', 'm', [
    q('(x + 3)(x − 3)', ['x² + 9', 'x² − 6', 'x² − 9'], 2, '(a + b)(a − b) = a² − b².', 'x² − 3² = x² − 9.', 'x² − 6 confond 3² et 3 × 2.'),
    q('x', ['51', '3', '15'], 1, 'On résout 5x − 4 = 11.', '5x = 15, donc x = 3.', '51, c’est l’image de 11.', 'f(x) = 5x − 4. Antécédent de 11 ?'),
    q('60', ['2² × 3 × 5', '4 × 15', '6 × 10'], 0, 'Uniquement des nombres premiers.', '60 = 4 × 15 = 2² × 3 × 5.', '4, 6, 10 et 15 ne sont pas premiers.', 'En facteurs premiers'),
    q('Volume', ['× 2', '× 4', '× 8'], 2, 'Le volume suit le cube.', '2³ = 8.', '× 4, c’est pour les aires.', 'Le rayon d’une boule double. Son volume ?'),
  ]],
  ['2nde', 'm', [
    q('(x − 4)²', ['x² − 16', 'x² + 16', 'x² − 8x + 16'], 2, '(a − b)² = a² − 2ab + b².', 'x² − 2 × x × 4 + 16.', 'x² − 16 oublie le double produit.'),
    q('M', ['(3 ; 5)', '(4 ; 6)', '(2 ; 3)'], 0, 'On fait la moyenne des coordonnées.', '(1 + 5)/2 = 3 et (2 + 8)/2 = 5.', '(4 ; 6), c’est le vecteur AB.', 'A(1 ; 2) et B(5 ; 8). Milieu M ?'),
    q('Solution', ['x > −3', 'x < −3', 'x < 3'], 1, 'Diviser par un négatif inverse le sens.', '6 ÷ (−2) = −3, donc x < −3.', 'Teste x = −4 : on trouve 8 > 6, c’est bon.', '−2x > 6'),
    q('1/√2', ['√2/2', '2√2', '√2'], 0, 'On multiplie en haut et en bas par √2.', '√2 ÷ (√2 × √2) = √2/2.', '√2 est deux fois trop grand.'),
  ]],
  ['1re', 'm', [
    q("f'(x)", ['2x + 3', 'x + 3', '2x'], 0, 'On dérive chaque terme.', 'x² donne 2x, et 3x donne 3.', '2x oublie le terme 3x.', 'f(x) = x² + 3x'),
    q(`u${b(10)}`, ['30', '35', '38'], 1, `u${b('n')} = u${b(0)} + n × r.`, '5 + 10 × 3 = 35.', `38, c’est u${b(11)}.`, `Suite arithmétique : u${b(0)} = 5 et r = 3.`),
    q('sin(π/6)', ['√3/2', '1', '1/2'], 2, 'π/6, c’est 30°.', 'sin(30°) = 1/2.', '√3/2, c’est le cosinus.'),
    q('u · v', ['11', '5', '(8 ; −3)'], 1, 'On calcule xx′ + yy′.', '2 × 4 + 3 × (−1) = 5.', 'Un produit scalaire est un nombre, pas un vecteur.', 'Vecteurs u(2 ; 3) et v(4 ; −1)'),
  ]],
  ['tle', 'm', [
    q('ln(6) − ln(2)', ['ln(4)', 'ln(3)', '3'], 1, 'ln(a) − ln(b) = ln(a/b).', 'ln(6/2) = ln(3).', 'ln(4) soustrait les nombres.'),
    q("(cos x)'", ['sin x', '−cos x', '−sin x'], 2, 'À connaître par cœur.', '(cos x)\' = −sin x.', 'Le signe moins, c’est pour cos, pas pour sin.'),
    q('E(X)', ['3', '2,1', '0,3'], 0, 'E(X) = n × p.', '10 × 0,3 = 3.', '2,1, c’est la variance : np(1 − p).', 'Loi binomiale : n = 10 et p = 0,3.'),
    q(`∫${b(1)}${p('e')} 1/x dx`, ['e', '1', 'e − 1'], 1, 'Une primitive de 1/x est ln(x).', 'ln(e) − ln(1) = 1 − 0 = 1.', 'e − 1, c’est la longueur de l’intervalle.'),
  ]],
  ['4e', 'p', [
    q(`O${b(2)}`, ['50 %', '20 %', '80 %'], 1, 'L’air, c’est surtout du diazote.', 'Environ 80 % de diazote, 20 % de dioxygène.', '80 %, c’est le diazote.', 'Part du dioxygène dans l’air, environ ?'),
    q('O', ['1', '3', '2'], 2, 'Le petit 2 concerne l’oxygène.', '1 carbone et 2 oxygènes.', '3, c’est le total des atomes.', 'Combien d’atomes d’oxygène dans CO₂ ?'),
    q('d', ['1 020 m', '113 m', '343 m'], 0, 'd = v × t.', '340 × 3 = 1 020 m.', 'L’orage est donc à environ 1 km.', 'Tonnerre 3 s après l’éclair. Son : 340 m/s.'),
    q('U', ['3 V', '6 V', '12 V'], 1, 'En dérivation, la tension est la même.', '6 V aux bornes de chaque lampe.', 'C’est en série que les tensions se partagent.', 'Deux lampes en dérivation, générateur 6 V.'),
  ]],
  ['3e', 'p', [
    q(`e${p('−')}`, ['12', '6', '3'], 1, 'Un atome est neutre.', '6 protons, donc 6 électrons.', 'Autant de charges − que de charges +.', 'Le carbone a 6 protons. Et d’électrons ?'),
    q('P', ['3 000 N', '30 N', '3 N'], 2, 'On convertit d’abord : 300 g = 0,3 kg.', '0,3 × 10 = 3 N.', '3 000 N oublie la conversion.', 'Masse 300 g, g = 10 N/kg. Poids ?'),
    q('E', ['1 kWh', '10 kWh', '1 000 kWh'], 0, 'E = P × t.', '100 × 10 = 1 000 Wh = 1 kWh.', '1 000, c’est en Wh.', 'Une lampe de 100 W pendant 10 h.'),
    q('Gaz', ['O₂', 'H₂', 'CO₂'], 1, 'Acide + fer : du dihydrogène.', 'Il détone avec une flamme.', 'CO₂, lui, trouble l’eau de chaux.', 'Acide chlorhydrique + fer. Quel gaz ?'),
  ]],
  ['2nde', 'p', [
    q('v', [`4,5×10${p(8)} m/s`, `2×10${p(8)} m/s`, `3×10${p(8)} m/s`], 1, 'v = c ÷ n.', '3 × 10⁸ ÷ 1,5 = 2 × 10⁸ m/s.', 'Rien ne va plus vite que c.', 'Lumière dans le verre : n = 1,5.'),
    q('M', ['17 g/mol', '33 g/mol', '18 g/mol'], 2, 'On compte chaque atome.', '2 × 1 + 16 = 18 g/mol.', '17 oublie un hydrogène.', 'H₂O avec H = 1 et O = 16 g/mol.'),
    q('N', [`3×10${p(23)}`, `12×10${p(23)}`, `6×10${p(23)}`], 0, `N = n × N${b('A')}.`, '0,5 × 6 × 10²³ = 3 × 10²³.', '12 × 10²³, c’est pour 2 mol.', `0,5 mol, N${b('A')} = 6 × 10²³ mol⁻¹.`),
    q('R', ['0 N', '5 N', '10 N'], 1, 'Immobile : les forces se compensent.', 'Même valeur que le poids : 5 N.', 'Avec 0 N, il passerait à travers la table.', 'Livre posé sur une table, poids 5 N. Réaction R ?'),
  ]],
  ['1re', 'p', [
    q('Type', ['Oxydation', 'Réduction', 'Combustion'], 1, 'Gagner des électrons : une réduction.', 'Cu²⁺ gagne 2 électrons.', 'L’oxydation, c’est une perte.', 'Cu²⁺ + 2 e⁻ → Cu'),
    q('C', ['0,05 mol/L', '0,2 mol/L', '0,1 mol/L'], 0, 'À l’équivalence : C × V = C′ × V′.', '0,1 × 10 ÷ 20 = 0,05 mol/L.', 'Deux fois plus de volume : deux fois moins concentré.', '20 mL dosés par 10 mL à 0,1 mol/L (1 pour 1).'),
    q(`E${b('m')}`, ['20 J', '1 500 J', '80 J'], 2, `E${b('m')} = E${b('c')} + E${b('pp')}.`, '30 + 50 = 80 J.', 'On additionne, on ne soustrait pas.', `E${b('c')} = 30 J et E${b('pp')} = 50 J.`),
    q('E', ['÷ 2', '× 2', '× 4'], 1, 'E = h × c ÷ λ.', 'λ deux fois plus petite : E deux fois plus grande.', 'Un photon bleu a plus d’énergie qu’un rouge.', 'Photon : λ est divisée par 2. Son énergie ?'),
  ]],
  ['tle', 'p', [
    q('a', ['0,5 m/s²', '5 m/s²', '200 m/s²'], 1, 'a = v² ÷ R.', '100 ÷ 20 = 5 m/s².', '0,5 oublie le carré.', 'Cercle à vitesse constante : 10 m/s, R = 20 m.'),
    q('Rapport', ['0', '4,8', '1'], 2, 'pH = pKa + log([A⁻]/[AH]).', 'log(1) = 0 : concentrations égales.', 'C’est le cas à la demi-équivalence.', 'pH = pKa = 4,8. Que vaut [A⁻]/[AH] ?'),
    q('Reste', ['1/8', '1/6', '1/3'], 0, 'On divise par 2 à chaque fois.', '1/2 × 1/2 × 1/2 = 1/8.', '1/6 multiplie 2 par 3 : c’est faux.', 'Part restante après 3 demi-vies ?'),
    q('v', ['augmente', 'diminue', 'constante'], 1, 'v = √(GM ÷ r).', 'r augmente, donc v diminue.', 'Plus haut, plus lent.', 'Orbite circulaire plus haute. La vitesse ?'),
  ]],
  ['6e', 'm', [
    q('L', ['3,5 m', '3,05 m', '3,005 m'], 1, '5 cm = 0,05 m.', '3 + 0,05 = 3,05 m.', '3,5 m, c’est 3 m 50 cm.', '3 m 5 cm, en mètres ?'),
    q('6 × 0,1', ['0,6', '60', '6,1'], 0, 'Multiplier par 0,1, c’est diviser par 10.', '6 ÷ 10 = 0,6.', 'Le résultat est plus petit que 6.'),
    q('50 % de 18', ['50', '8', '9'], 2, '50 %, c’est la moitié.', '18 ÷ 2 = 9.', '50 % ne veut pas dire 50.'),
    q('7/4', ['7,4', '1,75', '1,34'], 1, '4/4 = 1, et 3/4 = 0,75.', '7/4 = 1 + 0,75 = 1,75.', '7,4 recopie les chiffres.', 'En nombre décimal'),
  ]],
  ['5e', 'm', [
    q('2 × 3 + 4 × 5', ['50', '26', '46'], 1, 'Les multiplications d’abord.', '6 + 20 = 26.', '50, c’est en calculant de gauche à droite.'),
    q('2/7 + 3/7', ['5/14', '6/7', '5/7'], 2, 'Même dénominateur : on additionne en haut.', '2/7 + 3/7 = 5/7.', '5/14 additionne aussi les dénominateurs.'),
    q('d', ['20 km', '9 km', '1,25 km'], 0, 'C’est proportionnel.', '4 × 5 = 20 km.', '9, c’est une addition.', 'Carte : 1 cm pour 5 km. Et 4 cm ?'),
    q('Moyenne', ['36', '14', '12'], 2, 'On additionne, puis on divise par 3.', '36 ÷ 3 = 12.', '36, c’est seulement la somme.', 'Notes : 8, 12 et 16.'),
  ]],
  ['4e', 'm', [
    q('5x − 2x', ['3', '3x', '7x'], 1, 'On compte les x.', '5x − 2x = 3x.', '3 : le x a disparu.'),
    q(`10${p(3)} × 10${p(4)}`, [`10${p(7)}`, `10${p(12)}`, `100${p(7)}`], 0, 'On additionne les exposants.', '3 + 4 = 7, donc 10⁷.', '10¹² multiplie les exposants.'),
    q('x', ['16', '24', '5'], 2, 'On divise les deux côtés par 4.', '20 ÷ 4 = 5.', '16, c’est 20 − 4.', '4x = 20'),
    q('450 000', [`45×10${p(4)}`, `4,5×10${p(5)}`, `4,5×10${p(4)}`], 1, 'Un seul chiffre avant la virgule.', '450 000 = 4,5 × 10⁵.', '45 × 10⁴ est égal, mais pas scientifique.', 'En écriture scientifique'),
  ]],
  ['3e', 'm', [
    q('(2x)²', ['2x²', '4x²', '4x'], 1, 'Le carré porte aussi sur le 2.', '2² × x² = 4x².', '2x² oublie le carré du 2.'),
    q('Coef.', ['0,85', '1,15', '0,15'], 0, 'On garde 100 − 15 = 85 %.', '85 % = 0,85.', '0,15, c’est seulement la baisse.', 'Baisser de 15 %, c’est multiplier par…'),
    q('x', ['7', '24,5', '7 ou −7'], 2, 'Deux nombres ont pour carré 49.', '7² = 49 et (−7)² = 49.', '−7 est souvent oublié.', 'x² = 49'),
    q('sin', ['2', '0,5', '18'], 1, 'Sinus = opposé ÷ hypoténuse.', '3 ÷ 6 = 0,5 : un angle de 30°.', 'Un sinus ne dépasse jamais 1.', 'Côté opposé 3, hypoténuse 6.'),
  ]],
  ['2nde', 'm', [
    q('27² − 23²', ['16', '200', '8'], 1, 'a² − b² = (a − b)(a + b).', '4 × 50 = 200.', '16, c’est (27 − 23)².'),
    q('Hausse', ['20 %', '22 %', '25 %'], 2, 'On doit retrouver 1 : 0,8 × 1,25 = 1.', '100 € → 80 €, puis 80 + 20 = 100 €.', '20 €, c’est 25 % de 80 €.', 'Après −20 %, quelle hausse pour revenir au prix ?'),
    q('u + v', ['(5 ; 3)', '(6 ; −4)', '(1 ; −5)'], 0, 'On additionne les coordonnées.', '3 + 2 = 5 et −1 + 4 = 3.', '(6 ; −4), c’est en multipliant.', 'Vecteurs u(3 ; −1) et v(2 ; 4)'),
    q('f(−3)', ['−10', '8', '−7'], 1, 'On met −3 entre parenthèses.', '(−3)² − 1 = 9 − 1 = 8.', '−10 oublie les parenthèses.', 'f(x) = x² − 1'),
  ]],
  ['1re', 'm', [
    q('Solutions', ['0', '1', '2'], 0, 'Δ = b² − 4ac.', '2² − 4 × 1 × 5 = −16.', 'Δ < 0 : aucune solution réelle.', 'x² + 2x + 5 = 0. Combien de solutions réelles ?'),
    q(`(e${p('2x')})'`, [`e${p('2x')}`, `2e${p('2x')}`, `2xe${p('2x')}`], 1, `(e${p('u')})' = u' × e${p('u')}.`, 'u = 2x, donc u\' = 2.', 'Le 2 devant est souvent oublié.'),
    q(`P${b('A')}(B)`, ['0,1', '0,7', '0,4'], 2, `P${b('A')}(B) = P(A ∩ B) ÷ P(A).`, '0,2 ÷ 0,5 = 0,4.', '0,1, c’est en multipliant.', 'P(A) = 0,5 et P(A ∩ B) = 0,2.'),
    q('1 + 2 + 4 + … + 64', ['128', '127', '126'], 1, 'Chaque terme est le double du précédent.', '2⁷ − 1 = 127.', 'Toujours 1 de moins que la puissance suivante.'),
  ]],
  ['tle', 'm', [
    q('x', ['2e', `e${p(2)}`, 'ln(2)'], 1, 'On applique l’exponentielle.', 'ln(x) = 2 donne x = e².', '2e, ce n’est pas e².', 'ln(x) = 2'),
    q('4!', ['24', '16', '10'], 0, 'Factorielle : on multiplie jusqu’à 1.', '4 × 3 × 2 × 1 = 24.', '10, c’est 4 + 3 + 2 + 1.'),
    q('Limite', ['+∞', '−1/3', '2'], 2, 'On divise en haut et en bas par x.', '(2 + 1/x) ÷ (1 − 3/x) tend vers 2.', '−1/3, c’est la valeur en 0.', '(2x + 1) / (x − 3), quand x tend vers +∞'),
    q('y', [`3e${p('x')}`, `Ce${p('3x')}`, `Ce${p('x')} + 3`], 1, `y' = ay donne y = Ce${p('ax')}.`, 'Ici a = 3.', 'Vérifie : en dérivant, le 3 sort devant.', "y' = 3y"),
  ]],
  ['4e', 'p', [
    q('Nom', ['Fusion', 'Vaporisation', 'Solidification'], 0, 'Solide → liquide : la fusion.', 'Pour la glace : à 0 °C.', 'La solidification, c’est l’inverse.', 'La glace devient liquide. C’est la…'),
    q('V', ['5 L', '0,05 L', '0,5 L'], 2, '1 L = 1 000 mL.', '500 ÷ 1 000 = 0,5 L.', '5 L, c’est dix fois trop.', '500 mL, c’est combien de litres ?'),
    q('m', ['20 g', '44 g', '32 g'], 1, 'La masse se conserve.', '12 + 32 = 44 g.', 'Rien ne se perd pendant la réaction.', '12 g de carbone + 32 g de O₂. Masse de CO₂ ?'),
    q('R', ['30 Ω', '1,2 Ω', '6,2 Ω'], 0, 'R = U ÷ I.', '6 ÷ 0,2 = 30 Ω.', '1,2, c’est en multipliant.', 'U = 6 V et I = 0,2 A.'),
  ]],
  ['3e', 'p', [
    q('Ion', [`Cl${p('+')}`, `Cl${b(2)}`, `Cl${p('−')}`], 2, 'L’atome a gagné un électron.', 'Une charge négative de plus : Cl⁻.', 'Cl₂, c’est le dichlore.', 'Formule de l’ion chlorure ?'),
    q('v', ['36 km/h', '2,8 km/h', '100 km/h'], 0, 'De m/s à km/h : on multiplie par 3,6.', '10 × 3,6 = 36 km/h.', '2,8, c’est en divisant.', '10 m/s, c’est combien en km/h ?'),
    q(`E${b('c')}`, ['× 4', '× 2', 'la même'], 1, `E${b('c')} = ½ × m × v².`, 'm n’est pas au carré : × 2.', '× 4, c’est quand la vitesse double.', 'La masse double, même vitesse. L’énergie cinétique ?'),
    q('P', ['50 W', '24 W', '2 200 W'], 2, 'P = U × I.', '220 × 10 = 2 200 W.', 'C’est la puissance d’une bouilloire.', 'U = 220 V et I = 10 A.'),
  ]],
  ['2nde', 'p', [
    q('Valence', ['4', '8', '6'], 2, 'On compte la dernière couche.', '2s² et 2p⁴ : 2 + 4 = 6.', '4 oublie le 2s².', '1s² 2s² 2p⁴ : électrons de valence ?'),
    q('V', ['10 mL', '1 mL', '90 mL'], 0, 'On divise par le facteur de dilution.', '100 ÷ 10 = 10 mL.', '90 mL, c’est l’eau à ajouter.', '100 mL dilués 10 fois. Volume à prélever ?'),
    q('T', ['440 s', '2,3 ms', '23 ms'], 1, 'T = 1 ÷ f.', '1 ÷ 440 ≈ 0,0023 s = 2,3 ms.', '440, c’est la fréquence.', 'Le « la » : f = 440 Hz. Période, environ ?'),
    q('m', ['80 g', '125 g', '100 g'], 0, 'm = ρ × V.', '0,8 × 100 = 80 g.', '125, c’est 100 ÷ 0,8.', '100 mL d’éthanol, ρ = 0,8 g/mL.'),
  ]],
  ['1re', 'p', [
    q('P', ['18 W', '4,5 W', '9,5 W'], 1, 'P = U × I.', '9 × 0,5 = 4,5 W.', '18, c’est en divisant.', 'Une pile de 9 V débite 0,5 A.'),
    q('Travail', ['négatif', 'nul', 'positif'], 0, 'Force opposée : travail résistant.', 'W = F × d × cos(180°) = −F × d.', 'Nul, c’est pour une force perpendiculaire.', 'Une force opposée au déplacement. Son travail ?'),
    q('η', ['250 %', '60 %', '40 %'], 2, 'Énergie utile ÷ énergie reçue.', '200 ÷ 500 = 0,4 = 40 %.', 'Un rendement ne dépasse jamais 100 %.', '500 J reçus, 200 J utiles. Rendement ?'),
    q('m', ['292,5 g', '11,7 g', '58,7 g'], 1, 'm = n × M.', '0,2 × 58,5 = 11,7 g.', '292,5, c’est en divisant.', '0,2 mol de sel, M = 58,5 g/mol.'),
  ]],
  ['tle', 'p', [
    q('pH', ['2', '12', '7'], 1, '[H₃O⁺] = 10⁻¹⁴ ÷ 10⁻² = 10⁻¹².', 'pH = 12 : c’est basique.', '2, c’est pour un acide fort.', 'Soude à 0,01 mol/L, à 25 °C.'),
    q('A', ['234', '236', '238'], 0, 'Une particule α emporte 4 nucléons.', '238 − 4 = 234.', 'Et Z passe de 92 à 90.', 'Uranium 238, désintégration α. Nouveau A ?'),
    q('Son', ['plus grave', 'identique', 'plus aigu'], 2, 'La fréquence perçue augmente.', 'C’est l’effet Doppler.', 'Quand elle s’éloigne : plus grave.', 'Une ambulance s’approche. Le son perçu ?'),
    q('θ', [`6×10${p('−3')} rad`, `6×10${p('−5')} rad`, '0,6 rad'], 0, 'θ = λ ÷ a.', '6 × 10⁻⁷ ÷ 10⁻⁴ = 6 × 10⁻³ rad.', 'On met tout en mètres d’abord.', 'Diffraction : λ = 600 nm, fente a = 0,1 mm.'),
  ]],
];
