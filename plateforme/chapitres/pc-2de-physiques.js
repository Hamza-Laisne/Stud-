// Physique-chimie, 2de : Les transformations physiques
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, n, arr, tab, gx, ch, num, maj, cat, qcm, ion } = K;
  const LT = { Eau: [334, 2260], Éthanol: [109, 855], Aluminium: [397], Fer: [247] };
  const TF = tab([['Espèce', 'Fusion (kJ/kg)'], ...Object.entries(LT).map(([x, [a]]) => [x, a])]);
  const CE = [['Fusion', 's', 'l', 1], ['Solidification', 'l', 's', 0], ['Vaporisation', 'l', 'g', 1], ['Liquéfaction', 'g', 'l', 0], ['Sublimation', 's', 'g', 1], ['Condensation', 'g', 's', 0]], NE = { s: 'solide', l: 'liquide', g: 'gaz' };
  const ES = [['H₂O', 'eau'], ['Fe', 'fer'], ['C₂H₆O', 'éthanol'], ['CO₂', 'dioxyde de carbone'], ['I₂', 'diiode'], ['Cu', 'cuivre']];
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '2de', id: 'physiques-2de', code: 'phy2', titre: 'Les transformations physiques', intro: 'Changements d’état : les nommer, les écrire, calculer l’énergie.', themes: [
    ['nom', 'Nommer un changement d’état', 'État de départ, état d’arrivée', 'solide, liquide, gaz', ['Solide → liquide : fusion. Liquide → solide : solidification.', 'Liquide → gaz : vaporisation. Gaz → liquide : liquéfaction.', 'Solide → gaz : sublimation. Gaz → solide : condensation.'], ['Du linge sèche dehors', ['eau liquide → vapeur', 'liquide vers gaz'], 'Vaporisation'], 'Fondre et se dissoudre, ce n’est pas pareil.'],
    ['equa', 'Écrire l’équation', 'Même formule des deux côtés', 'H₂O(s) → H₂O(l)', ['La formule ne change pas.', 'On écrit l’état : (s), (l) ou (g).', 'Les molécules restent les mêmes, leur agencement change.'], ['Ébullition de l’eau', ['départ : liquide, (l)', 'arrivée : gaz, (g)'], 'H₂O(l) → H₂O(g)'], 'Si la formule change, la transformation n’est pas physique.'],
    ['ener', 'Absorber ou libérer', 'Endothermique ou exothermique', 'fusion : absorbe', ['Vers un état plus désordonné (fusion, vaporisation, sublimation) : endothermique.', 'Dans l’autre sens : exothermique.'], ['La sueur s’évapore', ['liquide → gaz', 'absorbe de l’énergie'], ['elle la prend à la peau', 'la peau se refroidit'], 'Endothermique'], 'Celui qui reçoit de l’énergie refroidit ce qui l’entoure.'],
    ['calc', 'Calculer l’énergie', 'Masse × énergie massique', 'Q = m × L', ['m en kg, L en kJ/kg, Q en kJ.', 'Fusion et solidification : même valeur, sens opposé.'], ['20 g de glace, L = 334 kJ/kg', ['20 ÷ 1 000 = 0,02 kg', 'g vers kg'], ['0,02 × 334 = 6,68', 'm × L'], '6,68 kJ'], 'Convertis la masse en kg.'],
  ] }, (q, S) => {
    S('nom');
    const SIT = obj(`Un glaçon fond dans un verre. | 0 | Solide vers liquide.
De la lave devient de la roche. | 1 | Liquide vers solide.
Un lac gèle. | 1 | Liquide vers solide.
Une flaque disparaît au soleil. | 2 | Liquide vers gaz.
L’eau bout dans une casserole. | 2 | Liquide vers gaz.
De la buée apparaît sur un miroir froid. | 3 | Gaz vers liquide.
De la rosée se dépose le matin. | 3 | Gaz vers liquide.
La carboglace disparaît sans couler. | 4 | Solide vers gaz, sans liquide.
Du givre se forme directement à partir de la vapeur. | 5 | Gaz vers solide, sans liquide.
Du chocolat coule dans une casserole chaude. | 0 | Solide vers liquide.`);
    q(1, 'situation', (R) => { const x = R.un(SIT), B = R.melange([0, 1, 2, 3, 4, 5].filter((i) => i !== x[1])).slice(0, 3); return ch(`${x[0]} Quel est ce changement d’état ?`, 'État de départ → état d’arrivée', CE[x[1]][0], B.map((i) => [CE[i][0], `C’est : ${NE[CE[i][1]]} vers ${NE[CE[i][2]]}.`]), [[x[2].replace('.', ''), 'départ et arrivée'], CE[x[1]][0]]); });
    q(1, 'contraire', (R) => { const k = R.int(0, 5), o = k ^ 1, B = R.melange([0, 1, 2, 3, 4, 5].filter((i) => i !== k && i !== o)).slice(0, 2); return ch(`Quel changement d’état est l’inverse de la ${CE[k][0].toLowerCase()} ?`, `${maj(CE[k][0].toLowerCase())} : ${NE[CE[k][1]]} vers ${NE[CE[k][2]]}`, CE[o][0], B.map((i) => [CE[i][0], `C’est : ${NE[CE[i][1]]} vers ${NE[CE[i][2]]}.`]), [[`${NE[CE[k][1]]} → ${NE[CE[k][2]]}`, CE[k][0].toLowerCase()], [`${NE[CE[o][1]]} → ${NE[CE[o][2]]}`, 'sens inverse'], CE[o][0]]); });
    q(2, 'dissolution', (R) => cat(R, (t) => `${t} Fusion ou dissolution ?`, ['Fusion', 'Dissolution'], obj(`Un sucre disparaît dans un café. | 1 | Il y a deux espèces : sucre et eau.
Du beurre devient liquide dans une poêle. | 0 | Une seule espèce, chauffée.
Un glaçon devient liquide au soleil. | 0 | Une seule espèce, chauffée.
Du sel disparaît dans l’eau des pâtes. | 1 | Il y a deux espèces : sel et eau.
De la cire de bougie coule près de la flamme. | 0 | Une seule espèce, chauffée.
Un comprimé disparaît dans un verre d’eau. | 1 | Il se disperse dans l’eau.
De l’étain devient liquide sous un fer à souder. | 0 | Une seule espèce, chauffée.`), 'Une ou deux espèces ?'));
    q(2, 'nature', (R) => cat(R, (t) => `${t} La transformation est-elle physique ou chimique ?`, ['Physique', 'Chimique'], obj(`L’eau se change en vapeur. | 0 | C’est toujours de l’eau.
Du bois brûle. | 1 | De nouvelles espèces se forment.
Du fer rouille. | 1 | La rouille n’est pas du fer.
Du verre fond dans un four. | 0 | C’est toujours du verre.
De l’iode solide devient un gaz violet. | 0 | C’est toujours du diiode.
Du lait caille avec du citron. | 1 | De nouvelles espèces se forment.
De la neige fond. | 0 | C’est toujours de l’eau.
Un comprimé effervescent fait des bulles de dioxyde de carbone. | 1 | Une nouvelle espèce se forme.`), 'L’espèce est-elle encore la même ?'));
    q(3, 'temperature', (R) => { const [x, f, e] = R.un([['l’éthanol', -114, 78], ['l’eau', 0, 100], ['le cyclohexane', 6.5, 81], ['le mercure', -39, 357], ['l’acétone', -95, 56]]), L = [[f - R.int(5, 20), f + R.int(5, 20), 0], [f + R.int(5, 20), f - R.int(5, 20), 1], [e - R.int(3, 15), e + R.int(3, 15), 2], [e + R.int(3, 15), e - R.int(3, 15), 3]], k = R.int(0, 3), [a, b] = L[k]; return ch(`Température de fusion de ${x.replace(/^le /, 'le ')} : ${n(f)} °C. Ébullition : ${e} °C. On passe de ${n(a)} °C à ${n(b)} °C. Quel changement d’état se produit ?`.replace('de le ', 'du '), 'Quelle température traverse-t-on ?', CE[k][0], [0, 1, 2, 3].filter((i) => i !== k).slice(0, 3).map((i) => [CE[i][0], `On traverse ${n(k < 2 ? f : e)} °C en ${b > a ? 'chauffant' : 'refroidissant'}.`]), [[`${n(Math.min(a, b))} < ${n(k < 2 ? f : e)} < ${n(Math.max(a, b))}`, k < 2 ? 'température de fusion traversée' : 'température d’ébullition traversée'], [b > a ? 'on chauffe' : 'on refroidit', `${NE[CE[k][1]]} → ${NE[CE[k][2]]}`], CE[k][0]]); });
    q(3, 'vf', (R) => vfl(R, `V | L’évaporation et l’ébullition sont deux formes de vaporisation. | L’une est lente, l’autre rapide.
F | La buée est de la vapeur d’eau. | Ce sont des gouttes d’eau liquide.
V | L’eau peut s’évaporer à 20 °C. | L’évaporation se fait à toute température, en surface.
F | Un solide devient toujours liquide avant de devenir gaz. | La sublimation saute l’état liquide.`, 'Départ et arrivée.'));
    S('equa');
    q(1, 'ecrire', (R) => { const k = R.int(0, 5), [f] = R.un(ES), [N0, a, b] = CE[k], o = ['s', 'l', 'g'].find((z) => z !== a && z !== b), w = (u, v) => ion(`${f}(${u}) → ${f}(${v})`); return ch(`Quelle est l’équation de la ${N0.toLowerCase()} de ${f} ?`, `${N0} : ${NE[a]} vers ${NE[b]}`, w(a, b), [[w(b, a), 'C’est le sens inverse.'], [w(a, o), `L’arrivée est ${b === 'l' ? 'un liquide' : b === 'g' ? 'un gaz' : 'un solide'}.`]], [[`départ : ${NE[a]}, (${a})`, `arrivée : ${NE[b]}, (${b})`], w(a, b)]); });
    q(1, 'lire', (R) => { const k = R.int(0, 5), [f] = R.un(ES), [N0, a, b] = CE[k], B = R.melange([0, 1, 2, 3, 4, 5].filter((i) => i !== k)).slice(0, 2); return ch(`Que représente l’équation ${ion(`${f}(${a}) → ${f}(${b})`)} ?`, 'Lis les états entre parenthèses.', `Une ${N0.toLowerCase()}`, B.map((i) => [`Une ${CE[i][0].toLowerCase()}`, `Ce serait (${CE[i][1]}) → (${CE[i][2]}).`]), [[`(${a}) → (${b})`, `${NE[a]} vers ${NE[b]}`], `Une ${N0.toLowerCase()}`]); });
    q(2, 'micro', (R) => cat(R, (t) => `${t} Quel est l’état ?`, ['Solide', 'Liquide', 'Gaz'], obj(`Les molécules sont très proches et ordonnées. | 0 | Elles vibrent sur place.
Les molécules vibrent sans se déplacer. | 0 | Elles gardent leur position.
Les molécules sont proches, mais désordonnées. | 1 | Elles glissent les unes sur les autres.
Les molécules se touchent et glissent les unes sur les autres. | 1 | Elles restent proches.
Les molécules sont très éloignées les unes des autres. | 2 | Elles occupent tout l’espace.
Les molécules se déplacent dans tout le volume disponible. | 2 | Elles sont très éloignées.`), 'Proches ? Ordonnées ?'));
    q(2, 'masse', (R) => { const m = R.un([50, 120, 200, 250, 18]), k = R.int(0, 1), v = arr(m / 0.92, 0); return num(k ? `${m} g de glace fondent complètement dans un bocal fermé. Quelle masse d’eau liquide obtient-on, en g ?` : `${m} g d’eau liquide gèlent dans une bouteille fermée. Quelle masse de glace obtient-on, en g ?`, 'Les molécules restent les mêmes.', m, [[v, 'C’est le volume qui change, pas la masse.'], [arr(m * 0.92, 1), 'C’est le volume qui change, pas la masse.']].filter((e) => e[0] !== m), [['aucune molécule ne part', 'récipient fermé'], [`${m} = ${m}`, 'masse conservée'], `${m} g`], 'g'); });
    q(3, 'faute', (R) => qcm(R, `Quelle équation ne représente pas une transformation physique ? | 2 H₂O(l) → 2 H₂(g) + O₂(g) | H₂O(s) → H₂O(l) > Même formule : c’est une fusion. | I₂(s) → I₂(g) > Même formule : c’est une sublimation. | Les formules changent.
Pourquoi la glace flotte-t-elle sur l’eau ? | Les molécules y sont plus espacées | Les molécules y sont plus légères > Ce sont les mêmes molécules. | Elle contient moins d’atomes par molécule > C’est toujours H₂O. | À masse égale, elle prend plus de place.
Que deviennent les molécules d’eau pendant l’ébullition ? | Elles s’éloignent les unes des autres | Elles se cassent en H₂ et O₂ > Ce serait une transformation chimique. | Elles grossissent > Leur taille ne change pas. | La formule reste H₂O.
On chauffe un solide. Il devient liquide à 80 °C, puis noircit et dégage de la fumée. Que s’est-il passé ? | Une transformation physique, puis une chimique | Deux transformations physiques > La fumée est une nouvelle espèce. | Deux transformations chimiques > La fusion est physique. | Fondre, puis brûler.`, 'La formule change-t-elle ?'));
    q(3, 'vf', (R) => vfl(R, `V | Pendant une fusion, la formule de l’espèce ne change pas. | Seul l’état change.
F | La vapeur d’eau est formée de H₂ et de O₂. | Elle est formée de molécules H₂O.
V | Dans un gaz, les molécules sont beaucoup plus espacées que dans un liquide. | Elles occupent tout l’espace.
F | Quand l’eau gèle, sa masse augmente. | Son volume augmente, pas sa masse.`, 'Mêmes molécules.'));
    S('ener');
    q(1, 'sens', (R) => { const k = R.int(0, 5), [N0, a, b, e] = CE[k]; return { ...ch(`La ${N0.toLowerCase()} est-elle endothermique ou exothermique ?`, `${NE[a]} vers ${NE[b]}`, e ? 'Endothermique' : 'Exothermique', [[e ? 'Exothermique' : 'Endothermique', e ? 'Il faut fournir de l’énergie pour séparer les molécules.' : 'Les molécules se rapprochent : de l’énergie est libérée.']], [[`${NE[a]} → ${NE[b]}`, e ? 'les molécules s’écartent ou se libèrent' : 'les molécules se rapprochent'], [e ? 'absorbe de l’énergie' : 'libère de l’énergie', e ? 'endo : reçoit' : 'exo : cède'], e ? 'Endothermique' : 'Exothermique']), deux: 1 }; });
    q(1, 'effet', (R) => cat(R, (t) => `${t} L’énergie est-elle absorbée ou libérée par l’eau ou la glace ?`, ['Absorbée', 'Libérée'], obj(`Un glaçon fond dans un jus. | 0 | Il prend de l’énergie au jus, qui refroidit.
La sueur s’évapore sur la peau. | 0 | Elle prend de l’énergie à la peau.
De la vapeur d’eau se liquéfie sur une vitre. | 1 | La vitre se réchauffe un peu.
L’eau gèle dans le congélateur. | 1 | Le congélateur doit évacuer cette énergie.
L’eau bout sur une plaque. | 0 | La plaque fournit l’énergie.
L’eau pulvérisée gèle sur des fleurs. | 1 | L’énergie libérée protège les fleurs du gel.`), 'L’eau reçoit ou cède ?'));
    q(2, 'pourquoi', (R) => qcm(R, `En sortant de la piscine, on a froid. Pourquoi ? | L’eau qui s’évapore prend de l’énergie à la peau | L’eau qui s’évapore donne de l’énergie > Elle en absorbe. | L’air est toujours plus froid que l’eau > On a froid même par temps chaud. | La vaporisation est endothermique.
Une brûlure par la vapeur est pire qu’une brûlure par l’eau à 100 °C. Pourquoi ? | La vapeur se liquéfie et libère de l’énergie | La vapeur est plus lourde > À volume égal, elle est bien plus légère. | La vapeur absorbe de l’énergie > Elle en libère en se liquéfiant. | La liquéfaction est exothermique.
Des viticulteurs arrosent leurs vignes avant une nuit de gel. Pourquoi ? | L’eau qui gèle libère de l’énergie | L’eau empêche le froid d’exister > Elle gèle elle aussi. | La glace est chaude > Elle est à 0 °C. | La solidification est exothermique.
Un glaçon rafraîchit mieux que la même masse d’eau à 0 °C. Pourquoi ? | Il absorbe aussi de l’énergie pour fondre | Il est plus froid que 0 °C > Même à 0 °C, il rafraîchit mieux. | Il contient plus de molécules > Même masse, même nombre de molécules. | La fusion est endothermique.`, 'Qui reçoit l’énergie ?'));
    q(2, 'palier', (R) => { const k = R.int(0, 1), T = R.un([0, 17, 6, 80]), a = T - 20, b = T + 20, P = k ? [[0, a], [4, T], [10, T], [14, b]] : [[0, b], [4, T], [10, T], [14, a]], m = a; return { ...ch(`<p>Que se passe-t-il entre 4 min et 10 min pour ce corps pur ?</p>${gx([14, 2, 2], [b, 10, 10, a], 't (min)', 'T (°C)', [P], [])}`, 'La température est constante.', k ? 'Il fond en absorbant de l’énergie' : 'Il se solidifie en libérant de l’énergie', [[k ? 'Il se solidifie en libérant de l’énergie' : 'Il fond en absorbant de l’énergie', k ? 'La température monte avant et après : on chauffe.' : 'La température baisse avant et après : on refroidit.'], ['Il ne se passe rien', 'Un palier correspond à un changement d’état.']], [[k ? 'on chauffe' : 'on refroidit', 'sens de la courbe'], [`palier à ${n(T)} °C`, 'changement d’état'], k ? 'Il fond en absorbant de l’énergie' : 'Il se solidifie en libérant de l’énergie']), cle: 'p' + k + T }; });
    q(3, 'melange', (R) => qcm(R, `On chauffe de l’eau qui bout déjà, deux fois plus fort. Que devient sa température ? | Elle reste à 100 °C | Elle double > L’énergie sert à vaporiser. | Elle augmente lentement > C’est un palier. | L’eau s’évapore seulement plus vite.
Un glaçon à 0 °C est posé dans de l’eau à 0 °C, sans échange avec l’extérieur. Que se passe-t-il ? | Le glaçon ne fond pas | Le glaçon fond > Rien ne lui fournit d’énergie. | L’eau se réchauffe > Rien ne lui fournit d’énergie. | Il faut de l’énergie pour fondre.
Un réfrigérateur fait vaporiser un fluide dans ses tuyaux intérieurs. Pourquoi ? | Le fluide absorbe l’énergie des aliments | Le fluide libère de l’énergie > Ce serait une liquéfaction. | Le fluide est glacé depuis l’usine > Il se refroidit en fonctionnant. | La vaporisation est endothermique.`, 'Où va l’énergie ?'));
    q(3, 'vf', (R) => vfl(R, `V | Pendant la fusion d’un corps pur, la température reste constante. | L’énergie sert à changer d’état.
F | Exothermique veut dire « qui absorbe de l’énergie ». | Qui en libère.
V | Une sublimation est endothermique. | Solide vers gaz : on sépare les molécules.
F | L’eau qui gèle refroidit l’air autour d’elle. | Elle lui cède de l’énergie.`, 'Endo : reçoit. Exo : cède.'));
    S('calc');
    q(1, 'direct', (R) => { const x = R.un(Object.keys(LT)), m = R.un([2, 3, 5, 0.5, 0.1, 10]), L = LT[x][0], r = arr(m * L); return num(`${TF}<p>Quelle énergie faut-il pour faire fondre ${n(m)} kg de l’espèce « ${x.toLowerCase()} », déjà à sa température de fusion, en kJ ?</p>`, 'm × L', r, [[arr(L / m, 2), 'On multiplie.'], [L, 'C’est pour 1 kg.']].filter((e) => e[0] !== r), [[`${n(m)} × ${L} = ${n(r)}`, 'm × L'], `${n(r)} kJ`], 'kJ'); });
    q(1, 'grammes', (R) => { const m = R.un([10, 20, 50, 100, 200, 250]), r = arr(m / 1000 * 334, 3); return num(`Un glaçon de ${m} g est à 0 °C. Quelle énergie absorbe-t-il pour fondre, en kJ ? (L = 334 kJ/kg)`, 'Convertis les grammes en kg.', r, [[m * 334, 'Convertis les grammes en kg.'], [arr(334 / m, 2), 'On multiplie.']], [[`${m} ÷ 1 000 = ${n(m / 1000)} kg`, 'g vers kg'], [`${n(m / 1000)} × 334 = ${n(r)}`, 'm × L'], `${n(r)} kJ`], 'kJ'); });
    q(2, 'masse', (R) => { const [x, L] = R.un([['de glace', 334], ['d’aluminium', 397], ['de fer', 247]]), m = R.un([2, 4, 5, 10, 0.5, 20]), Q = arr(L * m); return num(`La fusion d’un bloc ${x} absorbe ${n(Q)} kJ. L’énergie massique de fusion est ${L} kJ/kg. Quelle est la masse du bloc, en kg ?`, 'Q ÷ L', m, [[arr(Q * L), 'On divise.'], [arr(L / Q, 4), 'Q ÷ L, pas l’inverse.']], [[`${n(Q)} ÷ ${L} = ${n(m)}`, 'Q ÷ L'], `${n(m)} kg`], 'kg'); });
    q(2, 'L', (R) => { const [x, L] = R.un([['d’eau', 334], ['d’éthanol', 109], ['de plomb', 25], ['de cuivre', 205], ['de zinc', 112]]), m = R.un([100, 200, 500, 50]), Q = arr(L * m / 1000, 3); return num(`Il faut ${n(Q)} kJ pour faire fondre ${m} g ${x} à sa température de fusion. Quelle est l’énergie massique de fusion, en kJ/kg ?`, 'Q ÷ m, avec m en kg', L, [[arr(Q / m, 5), 'Convertis la masse en kg.'], [arr(Q * m / 1000, 4), 'On divise.']].filter((e) => e[0] !== L), [[`${m} g = ${n(m / 1000)} kg`, '÷ 1 000'], [`${n(Q)} ÷ ${n(m / 1000)} = ${L}`, 'Q ÷ m'], `${L} kJ/kg`], 'kJ/kg'); });
    q(3, 'deux', (R) => { const m = R.un([1, 2, 0.5, 0.1]), a = arr(m * 334), b = arr(m * 2260), r = arr(a + b); return num(`On fait fondre ${n(m)} kg de glace à 0 °C. Plus tard, on vaporise cette eau à 100 °C. Quelle énergie ont demandé ces deux changements d’état, en kJ ? (Fusion : 334 kJ/kg. Vaporisation : 2 260 kJ/kg.)`, 'Deux calculs, puis une somme', r, [[a, 'Ajoute la vaporisation.'], [b, 'Ajoute la fusion.']], [[`${n(m)} × 334 = ${n(a)} kJ`, 'fusion'], [`${n(m)} × 2 260 = ${n(b)} kJ`, 'vaporisation'], [`${n(a)} + ${n(b)} = ${n(r)}`, 'total'], `${n(r)} kJ`], 'kJ'); });
    q(3, 'duree', (R) => { const P = R.un([1, 2, 0.5]), m = R.un([0.5, 1, 2, 0.1]), Q = m * 2260, t = Q / P; return num(`Une plaque fournit ${n(P)} kJ par seconde à de l’eau qui bout. Combien de secondes faut-il pour vaporiser ${n(m)} kg ? (L = 2 260 kJ/kg)`, 'Énergie totale ÷ énergie par seconde', t, [[arr(Q * P), 'On divise par l’énergie reçue chaque seconde.'], [arr(2260 / P), 'C’est la durée pour 1 kg.']].filter((e) => e[0] !== t), [[`${n(m)} × 2 260 = ${n(Q)} kJ`, 'énergie totale'], [`${n(Q)} ÷ ${n(P)} = ${n(t)}`, 'par seconde'], `${n(t)} s`], 's'); });
    q(3, 'vf', (R) => vfl(R, `V | Vaporiser 1 kg d’eau demande plus d’énergie que faire fondre 1 kg de glace. | 2 260 > 334.
F | Solidifier 1 kg d’eau demande de fournir 334 kJ. | L’eau libère 334 kJ.
V | Pour faire fondre deux fois plus de glace, il faut deux fois plus d’énergie. | Q = m × L.
F | L’énergie massique est la même pour toutes les espèces. | 334 pour l’eau, 109 pour l’éthanol.`, 'Q = m × L.'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
