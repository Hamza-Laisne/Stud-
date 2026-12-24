// QCM : 4 questions, 3 réponses au choix, même habillage que les vrai ou faux et les duels.
// Exemple à faire valider avant de refaire les 48 vidéos.
const M = 'Maths';
// question, [A, B, C], bonne réponse (0, 1, 2), titre, explication, exemple
exports.QCM = [
  ['qcm-03-6e', M, '6<sup>e</sup>', [
    ['3 × 25 ?', ['65', '75', '85'], 1, '3 × 25 = 75', '25 + 25 = 50, et 50 + 25 = 75.', 'Comme 3 pièces de 25 centimes.'],
    ['45 + 28 ?', ['73', '63', '67'], 0, '45 + 28 = 73', '45 + 30 = 75, puis on enlève 2.', '63, c’est en oubliant la retenue.'],
    ['1,5 + 1,5 ?', ['2,10', '2,5', '3'], 2, '1,5 + 1,5 = 3', '0,5 + 0,5 = 1, et 1 + 1 = 2.', '1,50 € + 1,50 € = 3 €.'],
    ['1 h 30 en minutes ?', ['90 min', '130 min', '100 min'], 0, '60 + 30 = 90 min', '1 heure, c’est 60 minutes.', '130 min, c’est 2 h 10.'],
  ]],
];
