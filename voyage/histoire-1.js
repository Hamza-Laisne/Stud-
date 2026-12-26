// Histoire 1 : « 5 potes, 1 voyage, 247 messages. » Sans voix : tout se comprend à l'image.
const son = [], S = (t, n = 'pop', v = .8, r = 1) => son.push([+t.toFixed(2), n, v, r]);
const palmier = () => { trait([[0, 90], [10, 20], [-4, -40]], { lisse: 1, w: 14 }); [[-80, -30], [-60, -80], [20, -92], [70, -50], [66, -6]].forEach(([x, y]) => trait([[-4, -40], [x * .6 - 4, y * .7 - 38], [x, y]], { lisse: 1, w: 13, c: K })); trait([[-90, 92], [-30, 84], [30, 92], [90, 84]], { lisse: 1, w: 12, c: ME }); };
const montagne = () => { trait([[-110, 80], [-30, -80], [20, 10], [50, -30], [110, 80]], { ferme: 1, f: CI, w: 11 }); trait([[-58, -24], [-30, -80], [-2, -28], [-20, -40], [-34, -20]], { ferme: 1, f: BL, w: 8 }); };
const tour = () => { trait([[-66, 88], [-22, -10], [0, -100], [22, -10], [66, 88]], { w: 12, lisse: 0 }); trait([[-24, -6], [24, -6]], { w: 11 }); trait([[-42, 36], [42, 36]], { w: 11 }); trait([[-34, 88], [0, 46], [34, 88]], { lisse: 1, w: 10 }); };
const billet = () => { trait([[-104, -50], [104, -50], [104, 50], [-104, 50]], { ferme: 1, f: BL, w: 11 }); texte('0 €', 0, 4, { s: 72, c: CO }); };
const tente = () => { trait([[-110, 78], [0, -84], [110, 78]], { ferme: 1, f: CO, w: 12 }); trait([[-30, 78], [0, 0], [30, 78]], { ferme: 1, f: K, w: 8 }); };
const PX = [170, 355, 540, 725, 910];
const ECR = [
  // 0 — l'accroche
  { d: 3.4, f: () => { g.fillStyle = CI; g.fillRect(0, 0, 1080, 1920); nuage(180 + T * 12, 830, .8); nuage(900 - T * 9, 910, .65); sol(1500, BL);
    titre('5 potes.', 330, { s: 132, a: -1 }); titre('1 voyage.', 490, { s: 132, a: .7 }); titre('*247 messages.*', 655, { s: 122, a: 1.4 });
    [1, 2, 0, 3, 4].forEach((q, i) => bon(PX[i], 1500, { q, s: .92, pose: 'tel', tel: 1, regard: .5, haut: .8, e: T > 1.6 ? 'o' : 'sourire', saut: Math.sin(borne((T - 1.4 - i * .05) / .3) * Math.PI) * 45 })); },
    s: (t) => { S(t + .7); S(t + 1.4, 'ding', .7); } },
  // 1 — l'idée
  { d: 4.2, f: () => { g.fillStyle = CI; g.fillRect(0, 0, 1080, 1920); sol(1500, BL); titre('Au début, tout va bien.', 330, { s: 84, a: .1 });
    const j = pr(1.7, .25); [1, 2, 3, 4].forEach((q, i) => { const X = [130, 330, 750, 950][i], b = T > 1.7 ? Math.abs(Math.sin((T - 1.7) * 7 + i)) * 60 : 0; bon(X, 1500, { q, s: .92, de: 'debout', pose: 'joie', p: j, e: T > 1.7 ? 'rire' : 'sourire', regard: i < 2 ? .6 : -.6, saut: b }); });
    bon(540, 1500, { q: 0, s: 1, de: 'debout', pose: 'hausse', p: pr(.4, .3), e: 'rire' });
    bulle('On part tous\nensemble cet été ?', 540, 740, { a: .5, s: 74, f: CO, c: '#fff', q: .1 });
    bulle('OUIII', 150, 1012, { a: 1.8, s: 60, q: -.5 }); bulle('Trop chaud !', 800, 870, { a: 2.1, s: 58, q: -.3 }); bulle('Je suis là', 300, 870, { a: 2.4, s: 56, q: .3 }); bulle('GO', 945, 1012, { a: 2.7, s: 60, q: .5 }); },
    s: (t) => { S(t + .5); [1.8, 2.1, 2.4, 2.7].forEach((a, i) => S(t + a, 'pop', .8, 1 + i * .1)); } },
  // 2 — personne n'est d'accord
  { d: 5, f: () => { g.fillStyle = BL; g.fillRect(0, 0, 1080, 1920); sol(1500, CI); titre('Sauf qu’il faut\nchoisir *où.*', 235, { s: 88, a: .1 });
    const I = [palmier, montagne, null, tour, tente], q = [1, 2, 0, 3, 4], A = [.7, 1.25, 9, 1.8, 2.35], Y = [1010, 735, 0, 735, 1010], X = [165, 365, 0, 715, 915];
    q.forEach((k, i) => { const on = T > A[i]; bon(PX[i] + (i === 2 ? 0 : i < 2 ? -25 : 25), 1500, { q: k, s: .92, de: 'debout', pose: i === 2 ? 'hausse' : 'joie', p: i === 2 ? pr(3, .3) : pr(A[i], .25), e: i === 2 ? (T > 3 ? 'triste' : 'o') : on ? 'rire' : 'sourire', regard: i === 2 ? Math.sin(T * 5) : 0, saut: on && i !== 2 ? Math.abs(Math.sin((T - A[i]) * 6)) * 24 : 0 }); });
    I.forEach((im, i) => im && bulle('', X[i], Y[i], { a: A[i], img: im, w: 260, H: 216, q: i < 2 ? -.3 : .3 }));
    bulle('Moi j’ai 0 €', 540, 1035, { a: 3.4, s: 54, f: SA, q: -.8 }); },
    s: (t) => { [.7, 1.25, 1.8, 2.35, 3.4].forEach((a, i) => S(t + a, 'pop', .8, 1 + i * .07)); } },
  // 3 — l'avalanche
  { d: 5.2, f: () => { g.fillStyle = CI; g.fillRect(0, 0, 1080, 1920); sol(1500, BL); titre('3 semaines plus tard…', 300, { s: 86, a: .1 });
    const n = Math.round(12 + 235 * dx(pr(.7, 3))), B = ['Alors ?', 'jsp', 'mdr', 'Et le budget ?', 'Pas le 12', 'Qui vote ?', 'haha', 'On fait quoi', 'Je dors', '???', 'On verra', 'Up', 'Trop cher', 'Quel mois ?'];
    const e = T > 2.6 ? 'colere' : 'triste'; bon(540, 1500, { q: 0, s: 1.15, de: 'tel', pose: 'cri', p: pr(2.6, .3), tel: T < 2.6, e, gx: T > 2.6 ? Math.sin(T * 50) * 4 : 0 });
    B.forEach((t, i) => { const a = .8 + i * .2, f = pr(a, .45); if (!f) return; const col = i % 2, X = col ? 800 + h(i) * 100 : 180 + h(i) * 100, Y = 1590 - Math.floor(i / 2) * 118; bulle(t, X, mix(830, Y, f * f), { a: a - .1, s: 46, f: i % 5 === 3 ? SA : BL, q: 0 }); });
    const z = 1 + .05 * Math.max(0, Math.sin(T * 18)) * (T > .7 && T < 3.7) + .18 * Math.sin(pr(3.7, .35) * Math.PI); g.save(); g.translate(540, 520); g.scale(z, z); texte(n, 0, 0, { s: 230, c: CO }); texte('messages', 0, 138, { s: 64 }); g.restore(); },
    s: (t) => { for (let i = 0; i < 14; i++) S(t + 1.2 + i * .2, 'tick', .7, 1 + (i % 4) * .08); S(t + 3.7, 'ding', .7); } },
  // 4 — le vent
  { d: 5.4, f: () => { g.fillStyle = BL; g.fillRect(0, 0, 1080, 1920);
    bulle('Bon. Je réserve\npour le 12 août ?', 640, 700, { a: .3, s: 74, f: CO, c: '#fff', q: .8 });
    if (T > 1.1) { g.globalAlpha = pr(1.1, .3); texte('Vu par 4 personnes', 960, 735, { s: 48, a: 'right', c: '#6B7080' }); g.globalAlpha = 1; }
    const fin = 3.1, p = T > 1.8 && T < fin ? 1 : 0; if (p) { bulle('', 230, 960, { a: 1.8, img: () => [-56, 0, 56].forEach((x, i) => { g.fillStyle = K; g.beginPath(); g.arc(x, -Math.max(0, Math.sin(T * 9 - i)) * 18 + 4, 15, 0, 7); g.fill(); }), w: 260, H: 130, q: -.6, out: fin - .18 }); }
    if (T > 3.3) titre('…', 880, { s: 190, a: 3.3, x: 230 });
    sol(1500, CI); bon(600, 1500, { q: 0, s: 1.35, de: 'tel', pose: T > 3.6 ? 'mou' : 'tel', p: pr(3.6, .5), tel: T < 3.6, e: T > 3.3 ? 'plat' : T > 1.8 ? 'sourire' : 'plat', regard: T > 3.6 ? 0 : .5, haut: T > 3.6 ? 0 : .8 }); },
    s: (t) => { S(t + .3); S(t + 1.1, 'tick', .7); S(t + 1.8, 'pop', .6, 1.2); S(t + 3.1, 'whoosh', .4, .8); } },
  // 5 — la chute
  { d: 6.4, f: () => { g.fillStyle = CI; g.fillRect(0, 0, 1080, 1920); soleil(200, 560); nuage(850 + T * 10, 480, .7); g.fillStyle = ME; g.fillRect(-20, 1130, 1120, 400); trait([[-20, 1130], [300, 1130], [700, 1130], [1100, 1130]], { w: 10 });
    for (let i = 0; i < 4; i++) { const X = ((i * 330 + T * 26) % 1300) - 100, Y = 1185 + (i % 2) * 62; trait([[X, Y], [X + 34, Y - 16], [X + 68, Y], [X + 102, Y - 16]], { lisse: 1, w: 8, c: BL }); }
    sol(1300, SA); titre('Le 12 août.', 300, { s: 116, a: .1 });
    trait([[330, 1580], [300, 1090]], { w: 14 }); trait([[60, 1130], [120, 1000], [296, 930], [480, 980], [560, 1090]], { lisse: 1, ferme: 0, f: CO, w: 12 }); trait([[60, 1130], [300, 1096], [560, 1090]], { lisse: 1, w: 12 });
    trait([[720, 1420], [920, 1420], [920, 1570], [720, 1570]], { ferme: 1, f: BL, w: 12 }); trait([[780, 1416], [780, 1370], [860, 1370], [860, 1416]], { w: 11 }); trait([[770, 1424], [770, 1566]], { w: 9 }); trait([[870, 1424], [870, 1566]], { w: 9 });
    bon(520, 1585, { q: 0, s: 1.15, pose: 'assis', sac: 0, tel: 1, e: T > 3.4 ? 'plat' : 'o', regard: T > 3.9 ? 0 : .5, haut: T > 3.9 ? 0 : .7 });
    bulle('Vous êtes où ??', 700, 700, { a: 1.2, s: 68, f: CO, c: '#fff', q: .7, out: 1e9 }); bulle('Ah c’était cette\nsemaine ?', 340, 925, { a: 3, s: 62, q: -.7 }); },
    s: (t) => { S(t + 1.2); S(t + 3, 'pop', .9, .85); S(t + 3.05, 'ding', .7); } },
  // 6 — l'appel à partager
  { d: 4, f: () => { g.fillStyle = BL; g.fillRect(0, 0, 1080, 1920); sol(1390, CI); titre('Envoie ça au pote\nqui organise *tout.*', 330, { s: 104, a: .1 }); titre('Toujours le même.', 595, { s: 66, a: 1.2 });
    titre('Wingfolio', 1485, { s: 84, a: 1.9 }); bon(540, 1405, { q: 0, s: 1.35, de: 'debout', pose: 'hausse', p: pr(.8, .35), e: 'plat', regard: T > 2.4 ? .8 : 0 }); },
    s: (t) => { S(t + .1); S(t + 1.2, 'ding', .7); } },
];
const TR = .32, deb = []; let D = 0; ECR.forEach((e, i) => { deb[i] = D; e.s(D); if (i) S(D - .05, 'whoosh', .5, 1.2); D += e.d; });
function image(t) {
  let i = ECR.length - 1; while (deb[i] > t) i--; const p = i ? dx(borne((t - deb[i]) / TR)) : 1;
  const une = (k, x) => { T = t - deb[k]; g.save(); g.beginPath(); g.rect(x, 0, 1080, 1920); g.clip(); g.translate(x, 0); ECR[k].f(); g.restore(); };
  if (p < 1) une(i - 1, -1080 * p); une(i, 1080 * (1 - p));
}
