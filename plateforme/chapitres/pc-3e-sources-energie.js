// Physique-chimie, 3e : L’énergie : sources, conversions, conservation
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, n, arr, ch, num, maj, cat, qcm, chaine } = K;
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '3e', id: 'sources-energie-3e', code: 'src3', titre: 'L’énergie : sources, conversions, conservation', intro: 'D’où vient l’énergie, ce qu’elle devient et comment la compter.', themes: [
    ['sour', 'Sources d’énergie', 'Renouvelable ou non', 'Soleil, vent, eau…', ['Renouvelables : Soleil, vent, eau, chaleur de la Terre, biomasse.', 'Non renouvelables : charbon, pétrole, gaz, uranium.', 'L’électricité n’est pas une source.'], ['Une éolienne', ['le vent', 'source'], ['toujours renouvelé', 'à notre échelle'], 'Renouvelable'], 'Renouvelable ne veut pas dire sans aucun effet.'],
    ['conv', 'Conversions', 'Ce qui entre, ce qui sort', 'chimique → thermique', ['Le convertisseur reçoit une forme et en fournit d’autres.', 'Une partie est utile, le reste est perdu.', 'Presque toujours, la perte est thermique.'], ['Un moteur de voiture', ['essence : énergie chimique', 'reçue'], ['roues : énergie cinétique', 'utile'], ['moteur chaud : énergie thermique', 'perdue'], 'Chimique → cinétique'], 'Un convertisseur ne crée pas d’énergie.'],
    ['bila', 'La conservation', 'Reçue = utile + perdue', 'rien ne disparaît', ['Reçue = utile + perdue.', 'Perdue = reçue − utile.', 'Part utile = utile ÷ reçue × 100.'], ['Une lampe reçoit 50 J, donne 20 J de lumière', ['50 − 20 = 30', 'reçue − utile'], '30 J perdus'], 'L’énergie utile n’est jamais plus grande que l’énergie reçue.'],
    ['puis', 'Énergie et durée', 'J et kWh', 'E = P × t', ['W × s : joules. kW × h : kWh.', '1 kWh = 3 600 000 J.', 'Même énergie en moins de temps : plus de puissance.'], ['1 500 W pendant 2 h', ['1 500 W = 1,5 kW', '÷ 1 000'], ['1,5 × 2 = 3', 'P × t'], '3 kWh'], 'Ne mélange pas les watts et les heures pour trouver des joules.'],
  ] }, (q, S) => {
    S('sour');
    q(1, 'renouv', (R) => cat(R, (t) => `${t} : source renouvelable ou non ?`, ['Renouvelable', 'Non renouvelable'], obj(`Le vent | 0 | Il souffle sans s’épuiser.
Le Soleil | 0 | Il brillera encore des milliards d’années.
L’eau d’un barrage | 0 | La pluie remplit le barrage.
La chaleur de la Terre | 0 | Elle se renouvelle à notre échelle.
Le bois d’une forêt replantée | 0 | Les arbres repoussent en quelques dizaines d’années.
Le pétrole | 1 | Il met des millions d’années à se former.
Le charbon | 1 | Il met des millions d’années à se former.
Le gaz naturel | 1 | Il met des millions d’années à se former.
L’uranium | 1 | Les réserves ne se reconstituent pas.`), 'Se renouvelle-t-elle à l’échelle d’une vie ?'));
    q(1, 'centrale', (R) => cat(R, (t) => `Quelle source utilise ${t} ?`, ['Le vent', 'L’eau', 'Le Soleil', 'L’uranium', 'Le gaz'], obj(`une éolienne | 0 | Le vent fait tourner les pales.
un barrage | 1 | L’eau fait tourner la turbine.
un panneau photovoltaïque | 2 | Il convertit la lumière du Soleil.
une centrale nucléaire | 3 | Elle casse des noyaux d’uranium.
une centrale à gaz | 4 | Elle brûle du gaz.
une usine marémotrice | 1 | L’eau des marées fait tourner la turbine.`), 'Qu’est-ce qui entre dans la centrale ?'));
    q(2, 'co2', (R) => cat(R, (t) => `${t} Rejette-t-elle beaucoup de dioxyde de carbone en fonctionnant ?`, ['Oui', 'Non'], obj(`Une centrale à charbon. | 0 | Elle brûle un combustible fossile.
Une centrale à gaz. | 0 | Elle brûle un combustible fossile.
Une voiture à essence. | 0 | Elle brûle du pétrole raffiné.
Une centrale nucléaire. | 1 | Elle ne brûle rien, mais produit des déchets radioactifs.
Une éolienne. | 1 | Elle ne brûle rien.
Un barrage. | 1 | Il ne brûle rien.
Une centrale solaire. | 1 | Elle ne brûle rien.`), 'Brûle-t-elle un combustible fossile ?'));
    q(2, 'part', (R) => { const a = R.un([60, 65, 70]), b = R.un([10, 12, 15]), d = 100 - a - b, k = R.int(0, 1), T = R.un([200, 400, 500]); return num(`Dans un pays, ${a} % de l’électricité est nucléaire, ${b} % vient des fossiles et le reste est renouvelable. Sur ${T} TWh, combien de TWh sont renouvelables ?`, 'Trouve d’abord le pourcentage.', T * d / 100, [[d, 'C’est le pourcentage.'], [T * (a + b) / 100, 'C’est la part non renouvelable.']].filter((e) => e[0] !== T * d / 100), [[`100 − ${a} − ${b} = ${d} %`, 'part renouvelable'], [`${T} × ${d} ÷ 100 = ${n(T * d / 100)}`, 'en TWh'], `${n(T * d / 100)} TWh`], 'TWh'); });
    q(3, 'choix', (R) => qcm(R, `Pourquoi ne peut-on pas compter seulement sur le solaire ? | Il ne produit rien la nuit | Le Soleil va bientôt s’éteindre > Pas avant des milliards d’années. | Il rejette beaucoup de dioxyde de carbone > Il n’en rejette pas en fonctionnant. | Il faut stocker l’énergie ou la compléter.
Une voiture électrique roule-t-elle toujours sans dioxyde de carbone ? | Cela dépend de la source de l’électricité | Oui, l’électricité est une source propre > Ce n’est pas une source : il faut la produire. | Non, elle en rejette en roulant > Elle n’a pas de pot d’échappement. | Charbon ou vent : ce n’est pas pareil.
Pourquoi dit-on que l’électricité n’est pas une source ? | Il faut une autre source pour la produire | Elle ne sert à rien > Elle sert à transporter l’énergie. | Elle s’épuise > On en produit en continu. | Vent, eau, gaz, uranium…
Pourquoi le charbon n’est-il pas renouvelable ? | Il se forme en millions d’années | On ne peut pas en extraire > On en extrait encore beaucoup. | Il ne brûle qu’une fois, comme le bois > Le bois repousse, lui. | On l’utilise bien plus vite qu’il ne se forme.`, 'Source, durée, disponibilité.'));
    q(3, 'vf', (R) => vfl(R, `F | L’uranium est une source renouvelable. | Les réserves ne se reconstituent pas.
V | Le pétrole vient d’êtres vivants très anciens. | Comme le charbon et le gaz.
F | Une source renouvelable produit toujours en continu. | Le vent et le Soleil sont variables.
V | Le vent vient indirectement du Soleil. | Le Soleil chauffe l’air de façon inégale.`, 'Renouvelable à notre échelle.'));
    S('conv');
    q(1, 'forme', (R) => cat(R, (t) => `${t} Quelle forme d’énergie est-ce ?`, ['Chimique', 'Cinétique', 'Thermique', 'Lumineuse'], obj(`L’énergie stockée dans l’essence. | 0 | Elle est libérée par combustion.
L’énergie stockée dans une pile. | 0 | Elle est libérée par une réaction chimique.
L’énergie stockée dans un sandwich. | 0 | Le corps la libère.
L’énergie du vent. | 1 | L’air est en mouvement.
L’énergie d’un vélo qui roule. | 1 | Il est en mouvement.
L’énergie d’une boisson très chaude. | 2 | Elle est liée à la température.
L’énergie que reçoit un panneau solaire. | 3 | Il reçoit la lumière du Soleil.`), 'Réaction, mouvement, température, lumière'));
    q(1, 'convert', (R) => cat(R, (t) => `Quelle conversion réalise ${t} ?`, ['Électrique → thermique', 'Électrique → cinétique', 'Cinétique → électrique', 'Lumineuse → électrique'], obj(`un grille-pain | 0 | Il chauffe.
un radiateur électrique | 0 | Il chauffe.
une bouilloire | 0 | Elle chauffe l’eau.
un ventilateur | 1 | Ses pales tournent.
une perceuse | 1 | Son foret tourne.
une éolienne | 2 | Ses pales entraînent un alternateur.
une dynamo de vélo | 2 | La roue l’entraîne.
un panneau photovoltaïque | 3 | Il reçoit de la lumière.`), 'Ce qui entre, puis ce qui est utile'));
    q(2, 'chaine', (R) => { const k = R.int(0, 4), D = [['Pile', 'électrique', 'Lampe', 'chimique', 'lumineuse'], ['Vent', 'cinétique', 'Éolienne', 'cinétique', 'électrique'], ['Essence', 'chimique', 'Moteur', 'chimique', 'cinétique'], ['Soleil', 'lumineuse', 'Panneau', 'lumineuse', 'électrique'], ['Secteur', 'électrique', 'Four', 'électrique', 'thermique']][k], W = R.melange(['lumineuse', 'électrique', 'cinétique', 'thermique', 'chimique'].filter((x) => x !== D[4] && !(x === 'thermique'))).slice(0, 2); return { ...ch(`<p>Quelle énergie utile fournit ce convertisseur ?</p>${chaine([D[0], D[1], D[2], '?', 'Utile'])}`, 'À quoi sert-il ?', maj(D[4]), W.map((w) => [maj(w), `${D[2]} : on veut de l’énergie ${D[4]}.`]), [[`reçue : ${D[1]}`, D[0].toLowerCase()], [`utile : ${D[4]}`, D[2].toLowerCase()], maj(D[4])]), cle: 'c' + k }; });
    q(2, 'perte', (R) => qcm(R, `Un téléphone chauffe pendant sa charge. Que montre cette chaleur ? | Une partie de l’énergie est perdue | La batterie crée de l’énergie > L’énergie ne se crée pas. | La batterie est vide > Elle se charge. | L’énergie thermique n’est pas utile ici.
Comment qualifier l’énergie thermique fournie par un radiateur ? | Utile | Perdue > Il est fait pour chauffer. | Créée > Elle vient de l’énergie électrique. | Utile ou perdue : cela dépend de l’usage.
Une voiture freine. Que devient son énergie cinétique ? | Elle devient thermique | Elle disparaît > L’énergie se conserve. | Elle devient chimique > L’essence ne revient pas dans le réservoir. | Les freins chauffent.
Une station de pompage remonte de l’eau la nuit. Quelle énergie stocke-t-elle ? | De l’énergie de hauteur | De l’énergie chimique > Il n’y a pas de réaction. | De l’énergie lumineuse > L’eau est simplement plus haute. | L’eau redescendra pour faire tourner une turbine.`, 'Utile, perdue, stockée.'));
    q(3, 'transfert', (R) => cat(R, (t) => `${t} Comment l’énergie est-elle surtout transférée ?`, ['Par contact', 'Par déplacement d’air ou d’eau', 'Par rayonnement'], obj(`Une cuillère chauffe dans une soupe. | 0 | La chaleur passe de proche en proche dans le métal.
Le manche d’une poêle devient chaud. | 0 | La chaleur passe de proche en proche dans le métal.
L’air chaud d’un radiateur monte vers le plafond. | 1 | L’air chaud se déplace.
L’eau tourne dans une casserole qui chauffe. | 1 | L’eau chaude se déplace.
Le Soleil chauffe la Terre à travers le vide. | 2 | Il n’y a pas de matière entre les deux.
On sent la chaleur d’un feu, de côté, à distance. | 2 | Il émet des infrarouges.
Un tee-shirt noir chauffe plus au soleil. | 2 | Le noir absorbe mieux le rayonnement.`), 'Solide, fluide, ou à distance ?'));
    q(3, 'vf', (R) => vfl(R, `F | Une pile fabrique de l’énergie à partir de rien. | Elle convertit de l’énergie chimique.
V | Le corps humain est un convertisseur. | Énergie chimique → cinétique et thermique.
V | Un objet noir au soleil chauffe plus vite qu’un objet blanc. | Il absorbe mieux le rayonnement.
F | La fusion et la fission, c’est pareil. | Fusion : des noyaux s’unissent. Fission : un noyau se casse.`, 'Rien ne se crée, tout se convertit.'));
    S('bila');
    q(1, 'perdue', (R) => { const a = R.int(4, 20) * 50, b = R.int(1, a / 50 - 1) * 50, k = R.int(0, 2), t = [`Un moteur reçoit ${a} J et fournit ${b} J utiles. Combien de joules sont perdus ?`, `Un moteur fournit ${b} J utiles et en perd ${a - b}. Combien de joules reçoit-il ?`, `Un moteur reçoit ${a} J et en perd ${b}. Combien de joules utiles fournit-il ?`][k], r = k === 1 ? a : a - b; return num(t, 'Reçue = utile + perdue', r, [[k === 1 ? Math.abs(a - 2 * b) : a + b, k === 1 ? 'On additionne.' : 'On soustrait.'], [b, k === 1 ? 'Il reçoit plus qu’il ne fournit.' : 'Relis la question.']].filter((e) => e[0] !== r), [[k === 1 ? `${b} + ${a - b} = ${a}` : `${a} − ${b} = ${a - b}`, k === 1 ? 'utile + perdue' : k ? 'reçue − perdue' : 'reçue − utile'], `${r} J`], 'J'); });
    q(1, 'possible', (R) => { const a = R.int(2, 9) * 100, k = R.int(0, 1), b = k ? a - R.int(1, 1) * 50 : a + R.int(1, 3) * 50; return { ...ch(`Une publicité annonce un moteur qui reçoit ${a} J et fournit ${b} J utiles. Est-ce possible ?`, 'Compare reçue et utile.', k ? 'Oui' : 'Non', [[k ? 'Non' : 'Oui', k ? 'L’énergie utile est plus petite que l’énergie reçue.' : 'Il ne peut pas fournir plus qu’il ne reçoit.']], [[`${b} ${k ? '<' : '>'} ${a}`, 'utile, reçue'], k ? 'Oui' : 'Non']), deux: 1 }; });
    q(2, 'rendement', (R) => { const a = R.un([200, 500, 1000, 50, 400]), p0 = R.un([10, 20, 25, 35, 40, 80, 90]), b = a * p0 / 100; return num(`Un appareil reçoit ${n(a)} J et fournit ${n(b)} J utiles. Quel pourcentage de l’énergie est utile ?`, 'Utile ÷ reçue × 100', p0, [[100 - p0, 'C’est la part perdue.'], [arr(a / b * 100, 1), 'Utile ÷ reçue, pas l’inverse.']], [[`${n(b)} ÷ ${n(a)} = ${n(p0 / 100)}`, 'utile ÷ reçue'], [`${n(p0 / 100)} × 100 = ${p0}`, 'en pourcentage'], `${p0} %`], '%'); });
    q(2, 'eolienne', (R) => { const a = R.un([1000, 2000, 5000, 600]), p0 = R.un([30, 40, 45, 20]), r = a * p0 / 100, k = R.int(0, 1); return num(`Une éolienne convertit ${p0} % de l’énergie du vent en électricité. Le vent lui apporte ${n(a)} kJ. Combien de kJ ${k ? 'ne sont pas convertis en électricité' : 'd’électricité produit-elle'} ?`, `${p0} % de ${n(a)}`, k ? a - r : r, [[k ? r : a - r, k ? 'C’est l’électricité produite.' : 'C’est la partie non convertie.'], [p0, 'C’est le pourcentage.']], [[`${n(a)} × ${p0} ÷ 100 = ${n(r)}`, 'électricité'], ...(k ? [[`${n(a)} − ${n(r)} = ${n(a - r)}`, 'le reste']] : []), `${n(k ? a - r : r)} kJ`], 'kJ'); });
    q(3, 'suite', (R) => { const a = R.un([1000, 2000, 500]), x = R.un([40, 50, 80]), y = R.un([50, 90, 20]), b = a * x / 100, r = b * y / 100; return num(`Une centrale reçoit ${n(a)} J et en convertit ${x} % en électricité. Un appareil utilise ensuite ${y} % de cette électricité. Combien de joules sont vraiment utiles ?`, 'Deux étapes', r, [[b, 'Il reste l’appareil à prendre en compte.'], [a * (x + y) / 100, 'Les pourcentages ne s’ajoutent pas.']].filter((e) => e[0] !== r), [[`${n(a)} × ${x} ÷ 100 = ${n(b)} J`, 'électricité'], [`${n(b)} × ${y} ÷ 100 = ${n(r)}`, 'utile'], `${n(r)} J`], 'J'); });
    q(3, 'vf', (R) => vfl(R, `V | Moins un appareil chauffe inutilement, plus sa part utile est grande. | Il y a moins de pertes.
F | L’énergie perdue a disparu. | Elle est surtout devenue thermique.
V | Une machine ne peut pas tourner pour toujours sans énergie. | Les frottements en convertissent une partie en chaleur.
F | Une lampe DEL crée plus d’énergie qu’une vieille ampoule. | Elle en gaspille moins.`, 'Reçue = utile + perdue.'));
    S('puis');
    q(1, 'joules', (R) => { const P = R.un([10, 60, 100, 1000, 2000]), t = R.un([10, 30, 60, 5]); return num(`Un appareil de ${n(P)} W fonctionne ${t} s. Combien de joules reçoit-il ?`, 'W × s', P * t, [[arr(P / t, 3), 'On multiplie.'], [P, 'C’est l’énergie pour 1 s.']], [[`${n(P)} × ${t} = ${n(P * t)}`, 'P × t'], `${n(P * t)} J`], 'J'); });
    q(1, 'kwh', (R) => { const P = R.un([1, 2, 1.5, 0.5, 3]), t = R.un([2, 3, 4, 5, 10]), r = arr(P * t); return num(`Un radiateur de ${n(P)} kW fonctionne ${t} h. Quelle énergie reçoit-il, en kWh ?`, 'kW × h', r, [[arr(P / t, 3), 'On multiplie.'], [r * 1000, 'Ce sont des Wh.']], [[`${n(P)} × ${t} = ${n(r)}`, 'P × t'], `${n(r)} kWh`], 'kWh'); });
    q(2, 'minutes', (R) => { const P = R.un([1200, 2000, 600, 1500]), m = R.un([2, 3, 5, 10]), r = P * m * 60; return num(`Un four de ${n(P)} W chauffe un plat pendant ${m} min. Combien de joules reçoit-il ?`, 'Durée en secondes', r, [[P * m, 'Convertis les minutes en secondes.'], [P * m / 60, 'Convertis les minutes en secondes.']], [[`${m} × 60 = ${m * 60} s`, 'durée'], [`${n(P)} × ${m * 60} = ${n(r)}`, 'P × t'], `${n(r)} J`], 'J'); });
    q(2, 'unite', (R) => { const k = R.un([2, 0.5, 3, 10, 0.1]), a = R.int(0, 1), J = k * 3600000; return a ? num(`Combien de joules font ${n(k)} kWh ?`, '1 kWh = 3 600 000 J', J, [[k * 3600, 'Il y a 1 000 W dans 1 kW.'], [k * 1000, 'Il y a aussi 3 600 s dans 1 h.']], [[`${n(k)} × 3 600 000 = ${n(J)}`, '1 000 W × 3 600 s'], `${n(J)} J`], 'J') : num(`Combien de kWh font ${n(J)} J ?`, '1 kWh = 3 600 000 J', k, [[J / 3600, 'Ce sont des Wh.'], [J / 1000, 'Ce sont des kJ.']], [[`${n(J)} ÷ 3 600 000 = ${n(k)}`, '1 kWh = 3 600 000 J'], `${n(k)} kWh`], 'kWh'); });
    q(3, 'puissance', (R) => { const E = R.un([6000, 9000, 12000, 1800]), a = R.un([30, 60]), b = R.un([10, 20]), P = [E / a, E / b]; return num(`Deux élèves montent les mêmes escaliers et dépensent chacun ${n(E)} J. Lina met ${a} s, Noé met ${b} s. Quelle est la puissance de Noé, en W ?`, 'Énergie ÷ durée', P[1], [[P[0], 'C’est celle de Lina.'], [E * b, 'On divise.']], [[`${n(E)} ÷ ${b} = ${n(P[1])}`, 'E ÷ t'], `${n(P[1])} W`], 'W'); });
    q(3, 'vf', (R) => vfl(R, `V | 1 W, c’est 1 J chaque seconde. | E = P × t.
F | Le kWh mesure une puissance. | C’est une énergie : kW × h.
V | Un appareil peu puissant peut consommer beaucoup s’il reste allumé longtemps. | E = P × t.
F | Un radiateur de 2 000 W pendant 1 h consomme 2 000 kWh. | 2 kW × 1 h = 2 kWh.`, 'E = P × t.'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
