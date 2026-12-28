// « 1 000 € ou 1 centime ? » (doublement pendant 30 jours). node outils/generer-centime.js
const C = { p1: .2, b1: 7.383, g1: 9.183, b2: 10.983, n1: 13.933, b3: 24.733, n2: 28.183, g2: 41.433, p2: 45.083, n3: 49.233 }, K = { n1: .92, n2: .92, n3: .95 }, m = (n, s) => C[n] + s / (K[n] || 1);
const J20 = m('n2', 6.88), J30 = m('n2', 10.8);
const sfx = [[m('p1', 0.913), 'ding', .5], [m('p1', 3.553), 'pop', .8, 1.2], [m('p1', 4.833), 'tick', .4], [m('p1', 6.133), 'tick', .4, 1.2], [C.b1 + .1, 'pop', .7], [m('g1', .9), 'pop', .7, 1.3], [C.b2 - .1, 'whoosh', .4], [13.583, 'whoosh', .8],
  ...[3.2, 5.12, 6.64].map((s, i) => [m('n1', s), 'pop', .8, 1 + i * .2]), ...Array.from({ length: 9 }, (_, i) => [m('n1', 7.92) + i * .14, 'tick', .25, 1 + i * .06]), [m('n1', 9.24), 'deception', .5], [27.833, 'whoosh', .8],
  ...Array.from({ length: 6 }, (_, i) => [m('n2', .94) + i * .2, 'tick', .25, 1 + i * .1]), [m('n2', 3.04), 'ding', .7], [m('n2', 4.32), 'whoosh', .4], [J20 - .2, 'whoosh', .7, .8], [J20, 'ding', .8, 1.1], [m('n2', 9.04), 'pop', .6], [J30 - .3, 'whoosh', .9, .7], [J30, 'ding', 1, 1.25], [J30 + .1, 'joie', .5],
  [41.133, 'whoosh', .8], [41.483, 'dun', .7], [44.783, 'whoosh', .7], [C.p2 + .05, 'dun', 1], [m('p2', 2), 'trombone', .5], [48.933, 'whoosh', .7], [m('n3', 1.48), 'pop', .5], [m('n3', 2.587), 'ding', .6, 1.2]];
require('./film')({ nom: 'centime', sortie: 'centime-1000', titre: '1 000 € ou 1 c ?', D: 53.7, couv: 6.9, C, K, sfx,
  mots: { Mille: '1 000', mille: '1 000', 'mille,': '1 000,', 'mille…': '1 000…', dix: '10', Dix: '10', trente: '30' }, suites: [['dix mille', '10 000'], ['dix millions', '10 millions']] });
