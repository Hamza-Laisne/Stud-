// Physique-chimie, 6e : Les changements d’état
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, n, tab, gx, dte, ch, num, cat, quel, qcm } = K;
  const NO = ['Fusion', 'Solidification', 'Vaporisation', 'Liquéfaction'], DE = ['du solide au liquide', 'du liquide au solide', 'du liquide au gaz', 'du gaz au liquide'];
  const EX = obj(`Un glaçon fond dans un verre. | 0 | Solide, puis liquide.
Le beurre fond dans la poêle. | 0 | Solide, puis liquide.
La neige fond au soleil. | 0 | Solide, puis liquide.
L’eau d’une flaque gèle. | 1 | Liquide, puis solide.
La cire d’une bougie éteinte durcit. | 1 | Liquide, puis solide.
On fabrique des glaçons au congélateur. | 1 | Liquide, puis solide.
Le linge sèche dehors. | 2 | L’eau liquide devient un gaz dans l’air.
Une flaque disparaît au soleil. | 2 | L’eau liquide devient un gaz dans l’air.
L’eau bout dans une casserole. | 2 | Liquide, puis gaz.
De la buée se forme sur un miroir froid. | 3 | La vapeur d’eau devient de fines gouttes.
Des gouttes apparaissent sur une bouteille sortie du frigo. | 3 | La vapeur d’eau de l’air devient liquide.
Un nuage se forme. | 3 | La vapeur d’eau devient de fines gouttes.`);
  const EAU = obj(`la neige | 0 | Ce sont des cristaux de glace.
la grêle | 0 | Ce sont des billes de glace.
le givre | 0 | Ce sont des cristaux de glace.
un glacier | 0 | C’est de la glace.
la pluie | 1 | Ce sont des gouttes.
le brouillard | 1 | Ce sont de très fines gouttes.
un nuage blanc | 1 | On le voit : ce sont de très fines gouttes, pas de la vapeur.
une rivière | 1 | L’eau coule.
la vapeur d’eau de l’air | 2 | Elle est invisible.`);
  const ligne = (R) => { const a = -R.int(1, 3) * 5, d = R.int(1, 3), D = R.int(2, 4); return { a, t1: 2 * d, t2: 2 * (d + D), fin: 2 * (d + D + 2), T: 20 }; };
  const gf = ({ a, t1, t2, fin, T: M0 }) => gx([fin, 2, 1], [20, 5, 5, a], 'temps (min)', 'température (°C)', [[[0, a], [t1, 0], [t2, 0], [fin, M0]]]);
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '6e', id: 'changements-6e', code: 'che6', titre: 'Les changements d’état', intro: 'Fusion, solidification, évaporation : quand la matière change d’état.', themes: [
    ['noms', 'Le bon nom', 'Fusion, vaporisation…', 'solide → liquide', ['On cherche l’état avant.', 'On cherche l’état après.', 'Solide → liquide : fusion. Liquide → solide : solidification.', 'Liquide → gaz : vaporisation. Gaz → liquide : liquéfaction.'], ['De la buée se forme sur une vitre', ['avant', 'vapeur d’eau : gaz'], ['après', 'fines gouttes : liquide'], 'Liquéfaction'], 'Le sucre dans l’eau ne fond pas : il se dissout.'],
    ['eau', 'L’eau dans la nature', 'Glace, pluie, vapeur', 'la vapeur est invisible', ['Neige, grêle, givre : solide.', 'Pluie, brouillard, nuage : liquide.', 'Vapeur d’eau : gaz invisible.'], ['Le « nuage » blanc au-dessus d’une casserole', ['on le voit', 'ce n’est pas de la vapeur'], 'Fines gouttes d’eau liquide'], 'Ce qui est blanc et visible n’est pas un gaz.'],
    ['temp', 'Mesurer la température', 'Lire un thermomètre', '0 °C et 100 °C', ['On lit sans sortir le thermomètre du liquide.', 'L’eau pure gèle et fond à 0 °C.', 'L’eau pure bout à 100 °C au niveau de la mer.'], ['De l’eau à −5 °C', ['−5 °C est plus froid que 0 °C', 'sous la température de fusion'], 'Elle est solide'], '−10 °C est plus froid que −5 °C.'],
    ['palier', 'Lire un palier', 'La température ne bouge plus', 'partie horizontale', ['Avant le palier : tout est solide.', 'Pendant : solide et liquide ensemble.', 'Après : tout est liquide.'], ['Palier de 4 min à 10 min', ['10 − 4 = 6', 'fin − début'], 'La fusion dure 6 min'], 'Pendant le palier, on chauffe toujours.'],
  ] }, (q, S) => {
    S('noms');
    q(1, 'nommer', (R) => cat(R, (t) => `${t} Quel est ce changement d’état ?`, NO, EX, 'Cherche l’état avant et l’état après.'));
    q(1, 'sens', (R) => { const k = R.int(0, 3); return ch(`Quel changement d’état va ${DE[k]} ?`, 'Pense à un exemple avec l’eau.', NO[k], R.melange([0, 1, 2, 3].filter((j) => j !== k)).map((j) => [NO[j], `C’est le passage ${DE[j]}.`]), [`Passage ${DE[k]}.`, NO[k]]); });
    q(2, 'exemple', (R) => quel(R, NO.map((x) => `Quelle situation est une ${x.toLowerCase()} ?`), EX, 'Cherche l’état avant et l’état après.'));
    q(2, 'inverse', (R) => { const k = R.int(0, 3), i = k ^ 1; return ch(`Quel est le changement d’état inverse de la ${NO[k].toLowerCase()} ?`, 'On échange l’état de départ et l’état d’arrivée.', NO[i], R.melange([0, 1, 2, 3].filter((j) => j !== i)).map((j) => [NO[j], `C’est le passage ${DE[j]}.`]), [`${NO[k]} : ${DE[k]}.`, `L’inverse va ${DE[i]}.`, NO[i]]); });
    q(3, 'suite', (R) => qcm(R, `On laisse un glaçon au soleil jusqu’à ce qu’il n’y ait plus rien. Quels changements d’état ont eu lieu ? | Fusion, puis vaporisation | Vaporisation, puis fusion > Le glaçon devient d’abord liquide. | Fusion, puis solidification > L’eau a disparu dans l’air : elle est devenue un gaz. | Solide, puis liquide, puis gaz.
La vapeur d’eau forme un nuage, puis le nuage donne de la neige. Quels changements d’état ont eu lieu ? | Liquéfaction, puis solidification | Fusion, puis solidification > Au départ, l’eau est un gaz. | Vaporisation, puis fusion > L’eau passe du gaz au liquide. | Gaz, puis liquide, puis solide.
On fait fondre du chocolat, puis on le laisse durcir dans un moule. Quels changements d’état ont eu lieu ? | Fusion, puis solidification | Solidification, puis fusion > Le chocolat est d’abord solide. | Fusion, puis liquéfaction > La liquéfaction part d’un gaz. | Solide, puis liquide, puis solide.
On met du sucre dans l’eau : il disparaît. Que s’est-il passé ? | Il s’est dissous | Il a fondu > Il n’a pas été chauffé : il s’est mélangé à l’eau. | Il s’est évaporé > L’eau a un goût sucré : il est toujours là. | Ce n’est pas un changement d’état.
Un glaçon rétrécit au congélateur, sans devenir liquide. Que fait l’eau ? | Elle passe du solide au gaz | Elle passe du solide au liquide > Il n’y a pas d’eau liquide. | Elle disparaît > L’eau ne disparaît pas : elle part dans l’air. | C’est une sublimation.`, 'Écris les états dans l’ordre.'));
    q(3, 'vf', (R) => vfl(R, `V | Un changement d’état est réversible. | L’eau gèle, et la glace peut fondre.
F | Le sucre fond dans l’eau. | Il se dissout dans l’eau.
V | La fusion et la solidification sont inverses. | Solide → liquide, et liquide → solide.
F | Quand l’eau bout, elle se transforme en air. | Elle devient de la vapeur d’eau.
V | La buée sur les lunettes vient de la vapeur d’eau de l’air. | La vapeur devient liquide sur le verre froid.`, 'Pense aux états avant et après.'));
    S('eau');
    q(1, 'etat', (R) => cat(R, (t) => `Dans quel état est l’eau dans cet exemple : ${t} ?`, ['Solide', 'Liquide', 'Gaz'], EAU, 'Ce qui est invisible est un gaz.'));
    q(1, 'trouver', (R) => quel(R, ['Où l’eau est-elle solide ?', 'Où l’eau est-elle liquide ?'], EAU, 'Glace ou gouttes ?'));
    q(2, 'sechage', (R) => qcm(R, `Dans quel cas le linge sèche-t-il le plus vite ? | Étendu, au soleil et au vent | En tas, au soleil > L’air ne passe pas entre les tissus. | Étendu, dans une salle de bain humide > L’air contient déjà beaucoup de vapeur. | Chaleur, vent et grande surface accélèrent l’évaporation.
On verse la même eau dans une assiette et dans une bouteille ouverte. Où disparaît-elle le plus vite ? | Dans l’assiette | Dans la bouteille > Sa surface au contact de l’air est petite. | En même temps > La surface n’est pas la même. | L’évaporation se fait à la surface.
On couvre un verre d’eau avec un film plastique. Que voit-on après une nuit ? | Des gouttes sous le film | Le verre est vide > La vapeur ne peut pas sortir. | De la glace sous le film > Il ne fait pas assez froid dans la pièce. | L’eau s’évapore, puis redevient liquide sur le film.`, 'L’évaporation se fait à la surface.'));
    q(2, 'visible', (R) => qcm(R, `On voit un « nuage » blanc au-dessus d’une casserole. De quoi est-il fait ? | De fines gouttes d’eau liquide | De vapeur d’eau > La vapeur d’eau est invisible. | De fumée > Rien ne brûle. | La vapeur se refroidit et redevient liquide.
Quand il fait froid, on voit un petit nuage en soufflant. De quoi est-il fait ? | De fines gouttes d’eau liquide | De vapeur d’eau > La vapeur d’eau est invisible. | D’air froid > L’air est invisible. | La vapeur de notre souffle se refroidit.
L’eau bout : de grosses bulles montent. Que contiennent-elles ? | De la vapeur d’eau | De l’air > L’air part au début du chauffage. Ensuite, ce sont des bulles de vapeur. | Rien > Une bulle est remplie d’un gaz. | L’eau liquide devient un gaz.
On sort une canette du frigo : des gouttes se forment dessus. D’où vient cette eau ? | De l’air autour | De l’intérieur de la canette > Le métal ne laisse pas passer l’eau. | Du métal > Le métal ne contient pas d’eau. | La vapeur d’eau de l’air devient liquide sur la canette froide.`, 'Un gaz est invisible. Les gouttes se voient.'));
    q(3, 'masse', (R) => { const m = R.int(4, 18) * 25; return num(`On met ${m} g d’eau au congélateur, dans une boîte fermée. Quelle est la masse de la glace obtenue ?`, 'A-t-on ajouté ou enlevé de l’eau ?', m, [[0, 'La glace a une masse.'], [m * 1.1, 'C’est le volume qui augmente, pas la masse.']], [['rien n’entre, rien ne sort', 'boîte fermée'], ['la masse ne change pas', 'changement d’état'], `${m} g`], 'g'); });
    q(3, 'vf', (R) => vfl(R, `V | La vapeur d’eau est invisible. | Comme l’air.
F | Un nuage est fait de vapeur d’eau seulement. | On le voit : il contient de fines gouttes.
V | L’eau peut s’évaporer à 20 °C. | C’est ce qui sèche le linge.
F | Il faut 100 °C pour qu’une flaque disparaisse. | Elle s’évapore lentement à toute température.
V | La glace prend plus de place que l’eau liquide. | Une bouteille pleine peut casser au congélateur.`, 'Pense à une flaque, à un nuage, à un glaçon.'));
    S('temp');
    q(1, 'lire', (R) => { const a = R.int(-9, 29), b = a + R.nz(-1, 1); return num(`<p>Quelle température lit-on ?</p>${dte(Math.floor(a / 10) * 10 - 10, Math.floor(a / 10) * 10 + 20, 1, [-20, -10, 0, 10, 20, 30, 40].filter((x) => x >= Math.floor(a / 10) * 10 - 10 && x <= Math.floor(a / 10) * 10 + 20), [[a, '?']])}`, 'Une petite graduation vaut 1 °C.', a, [[-a, 'Regarde de quel côté de 0 se trouve le point.'], [b, 'Recompte les graduations.']], [['1 graduation : 1 °C', '10 graduations pour 10 °C'], `${n(a)} °C`], '°C'); });
    q(1, 'eau', (R) => { const k = R.int(0, 2), t = [R.int(-18, -2), R.int(3, 95), R.int(102, 130)][k], E0 = ['Solide', 'Liquide', 'Gaz'], e = ['En dessous de 0 °C, l’eau pure est de la glace.', 'Entre 0 °C et 100 °C, l’eau pure est liquide.', 'Au-dessus de 100 °C, l’eau pure est un gaz.'][k]; return ch(`Dans quel état est l’eau pure à ${n(t)} °C, au niveau de la mer ?`, 'Compare à 0 °C et à 100 °C.', E0[k], E0.filter((_, j) => j !== k).map((x) => [x, e]), [e, E0[k]]); });
    q(2, 'froid', (R) => { const a = R.int(2, 9), b = R.int(1, a - 1), d = R.int(1, 8), L = R.melange([-a, -b, d]); return ch(`Quelle est la température la plus froide ?`, 'Avec le signe −, plus le nombre est grand, plus il fait froid.', `−${a} °C`, [[`−${b} °C`, `−${a} °C est plus loin sous 0.`], [`${d} °C`, 'C’est au-dessus de 0.']], [[`−${a} ; −${b} ; ${d}`, 'de la plus froide à la plus chaude'], `−${a} °C`]); });
    q(2, 'ecart', (R) => { const a = R.int(2, 12), b = R.int(3, 20); return num(`Un glaçon est à −${a} °C. Sa température augmente jusqu’à ${b} °C. De combien de degrés a-t-elle augmenté ?`, 'On passe par 0.', a + b, [[Math.abs(b - a), `De −${a} à 0, il y a déjà ${a} degrés.`], [b, `On part de −${a} °C, pas de 0 °C.`]], [[`de −${a} à 0 : ${a}`, 'premier morceau'], [`de 0 à ${b} : ${b}`, 'deuxième morceau'], [`${a} + ${b} = ${a + b}`, 'total'], `${a + b} °C`], '°C'); });
    q(3, 'tableau', (R) => { const D = [['Eau', 0, 100], ['Éthanol', -114, 78], ['Mercure', -39, 357], ['Cire', 60, 370]], [s, f, v] = R.un(D), t = R.un([-50, 20, 70, 90, 120]), k = t < f ? 0 : t < v ? 1 : 2, E0 = ['Solide', 'Liquide', 'Gaz'], e = [`${n(t)} °C est plus bas que ${n(f)} °C : pas encore fondu.`, `${n(t)} °C est entre ${n(f)} °C et ${n(v)} °C.`, `${n(t)} °C est plus haut que ${n(v)} °C.`][k]; return { ...ch(`<p>Températures de changement d’état :</p>${tab([['Matière', 'Fond à', 'Bout à'], ...D.map((x) => [x[0], `${n(x[1])} °C`, `${n(x[2])} °C`])])}<p>Dans quel état est ${s === 'Eau' ? 'l’eau' : s === 'Éthanol' ? 'l’éthanol' : s === 'Cire' ? 'la cire' : 'le mercure'} à ${n(t)} °C ?</p>`, 'Compare la température aux deux valeurs de la ligne.', E0[k], E0.filter((_, j) => j !== k).map((x) => [x, e]), [e, E0[k]]), cle: s + t }; });
    q(3, 'vf', (R) => vfl(R, `F | On sort le thermomètre du liquide pour lire la température. | Il se mettrait à la température de l’air.
V | −8 °C est plus froid que −3 °C. | −8 est plus loin sous 0.
V | L’eau pure fond et gèle à la même température. | Les deux se font à 0 °C.
F | L’eau bout toujours à 100 °C, même en haut d’une montagne. | En altitude, elle bout à une température plus basse.
F | Le thermomètre doit toucher le fond de la casserole. | Le fond est plus chaud que le liquide.`, 'Pense à une mesure réelle.'));
    S('palier');
    q(1, 'duree', (R) => { const g = ligne(R), d = g.t2 - g.t1; return num(`<p>On chauffe de la glace. Combien de temps dure la fusion ?</p>${gf(g)}`, 'Le palier est la partie horizontale.', d, [[g.t2, `C’est l’instant où elle finit. Elle commence à ${g.t1} min.`], [g.fin, 'C’est la durée de toute l’expérience.'], [g.t1, 'C’est l’instant où la fusion commence.']], [[`début du palier : ${g.t1} min`, 'lecture'], [`fin du palier : ${g.t2} min`, 'lecture'], [`${g.t2} − ${g.t1} = ${d}`, 'fin − début'], `${d} min`], 'min'); });
    q(1, 'temperature', (R) => { const g = ligne(R); return ch(`<p>À quelle température cette glace fond-elle ?</p>${gf(g)}`, 'Cherche la partie horizontale.', '0 °C', [[`${n(g.a)} °C`, 'C’est la température au départ.'], ['20 °C', 'C’est la température à la fin.'], [`${g.t1} °C`, `${g.t1} min est un temps, pas une température.`]], [['palier à 0 °C', 'partie horizontale'], '0 °C']); });
    q(2, 'instant', (R) => { const g = ligne(R), k = R.int(0, 2), t = [g.t1 - 1, g.t1 + R.int(1, g.t2 - g.t1 - 1), g.t2 + R.int(1, 3)][k], r = ['Que de la glace', 'De la glace et de l’eau liquide', 'Que de l’eau liquide'], e = ['Avant le palier, tout est solide.', 'Pendant le palier, les deux sont présents.', 'Après le palier, tout est liquide.'][k]; return { ...ch(`<p>On chauffe de la glace. Qu’y a-t-il dans le récipient à ${t} min ?</p>${gf(g)}`, 'Est-on avant, pendant ou après le palier ?', r[k], r.filter((_, j) => j !== k).map((x) => [x, e]), [[`palier de ${g.t1} à ${g.t2} min`, 'lecture'], e, r[k]]), cle: 'i' + k }; });
    q(2, 'tableau', (R) => { const a = R.int(2, 4), d = R.int(2, 3), L = []; for (let i = 0; i < a; i++) L.push((i - a) * 4); for (let i = 0; i < d; i++) L.push(0); L.push(5); const p0 = R.un([2, 3, 5]); return num(`<p>On relève la température toutes les ${p0} minutes, en chauffant de la glace.</p>${tab([['Temps (min)', 'Température (°C)'], ...L.map((t, i) => [`${i * p0}`, n(t)])])}<p>À quel instant voit-on pour la première fois 0 °C ?</p>`, 'Cherche le premier 0 dans la colonne de droite.', a * p0, [[a, `Les mesures sont faites toutes les ${p0} min.`], [(a + d - 1) * p0, 'C’est la dernière mesure à 0 °C.']], [['première ligne avec 0 °C', 'début du palier'], `${a * p0} min`], 'min'); });
    q(3, 'eau', (R) => qcm(R, `L’eau bout déjà dans la casserole. On met le feu plus fort. Que devient la température de l’eau ? | Elle reste à 100 °C | Elle monte à 120 °C > Pendant le changement d’état, la température ne change pas. | Elle baisse > On chauffe toujours. | L’eau bout plus vite, mais pas plus chaud.
Un verre contient de l’eau et des glaçons qui fondent. Quelle est la température, après mélange ? | 0 °C | 10 °C > Tant qu’il reste de la glace, on est sur le palier. | −10 °C > L’eau liquide serait gelée. | Solide et liquide ensemble : c’est le palier.
Pendant la fusion, on chauffe, mais la température ne monte pas. À quoi sert la chaleur ? | À faire fondre la glace | À rien > Sans chaleur, la glace ne fondrait pas. | À refroidir l’eau > La température reste la même. | L’énergie sert à changer d’état.
Comment voit-on sur le graphique que toute la glace a fondu ? | La température monte à nouveau | La courbe devient horizontale > C’est le début de la fusion. | La courbe s’arrête à 0 °C > À 0 °C, il peut rester de la glace. | C’est la fin du palier.`, 'Pense au palier.'));
    q(3, 'vf', (R) => vfl(R, `V | Pendant le palier, la température ne change pas. | La courbe est horizontale.
F | Pendant le palier, on a arrêté de chauffer. | On chauffe toujours, la glace fond.
V | Pendant la fusion, il y a du solide et du liquide. | C’est le moment du changement d’état.
F | Avec deux fois plus de glace, le palier est à une autre température. | Il est toujours à 0 °C, mais il dure plus longtemps.`, 'Regarde la partie horizontale.'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
