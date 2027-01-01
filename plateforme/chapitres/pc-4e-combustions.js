// Physique-chimie, 4e : Combustions et effet de serre
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, n, gx, ch, num, chi, cat, qcm } = K;
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '4e', id: 'combustions-4e', code: 'cmb4', titre: 'Combustions et effet de serre', intro: 'Ce qui brûle, ce que cela produit, et l’effet sur le climat.', themes: [
    ['brul', 'Ce qu’il faut pour brûler', 'Combustible, comburant, énergie', 'triangle du feu', ['Combustible : ce qui brûle.', 'Comburant : le plus souvent le dioxygène de l’air.', 'Il faut aussi une source de chaleur pour démarrer.'], ['Un feu de bois', ['bois', 'combustible'], ['dioxygène', 'comburant'], ['allumette', 'source de chaleur'], 'Les trois sont réunis'], 'Supprimer un seul des trois éteint le feu.'],
    ['prod', 'Les produits', 'Avec C : CO₂. Avec H : H₂O', 'prévoir', ['Atomes C dans le combustible : CO₂.', 'Atomes H dans le combustible : H₂O.', 'C + O₂ → CO₂', 'CH₄ + 2 O₂ → CO₂ + 2 H₂O'], ['Le méthane CH₄', ['C', 'donne CO₂'], ['H', 'donne H₂O'], 'CO₂ et H₂O'], 'Le dihydrogène ne contient pas de C : il ne donne que de l’eau.'],
    ['dang', 'Complète ou incomplète', 'Bleue ou jaune', 'attention au CO', ['Assez de dioxygène : complète, flamme bleue.', 'Pas assez : incomplète, flamme jaune, suie et CO.', 'Le CO est invisible, sans odeur et mortel.'], ['Une flamme de gaz jaune', ['dioxygène insuffisant', 'incomplète'], 'Risque de CO'], 'CO tue, CO₂ réchauffe la planète : ne pas confondre.'],
    ['clim', 'L’effet de serre', 'Utile, mais il augmente', '−18 °C ou 15 °C', ['Le sol chauffé émet des infrarouges.', 'Les gaz à effet de serre en absorbent une partie.', 'Principaux gaz : CO₂, CH₄, N₂O.', 'Plus de gaz : la Terre se réchauffe.'], ['Sans effet de serre', ['environ −18 °C', 'au lieu de 15 °C'], '33 °C de moins'], 'Le trou dans la couche d’ozone est un autre problème.'],
  ] }, (q, S) => {
    S('brul');
    q(1, 'role', (R) => cat(R, (t) => `${t} Quel est son rôle dans la combustion ?`, ['Combustible', 'Comburant', 'Source de chaleur'], obj(`Le bois dans la cheminée. | 0 | C’est ce qui brûle.
Le gaz de la cuisinière. | 0 | C’est ce qui brûle.
La cire d’une bougie. | 0 | C’est ce qui brûle.
L’essence dans un moteur. | 0 | C’est ce qui brûle.
Le dioxygène de l’air. | 1 | Il permet au combustible de brûler.
L’étincelle d’un briquet. | 2 | Elle démarre la combustion.
L’allumette enflammée sous le papier. | 2 | Elle démarre la combustion.`), 'Brûle, aide à brûler, ou démarre ?'));
    q(1, 'eteindre', (R) => cat(R, (t) => `${t} Qu’a-t-on supprimé surtout ?`, ['Le combustible', 'Le comburant', 'La chaleur'], obj(`On ferme le robinet du gaz. | 0 | Il n’y a plus rien à brûler.
On enlève les bûches du feu. | 0 | Il n’y a plus rien à brûler.
On pose un couvercle sur une casserole en feu. | 1 | Le dioxygène n’arrive plus.
On étouffe une flamme avec une couverture. | 1 | Le dioxygène n’arrive plus.
On recouvre le feu de sable. | 1 | Le dioxygène n’arrive plus.
On arrose des braises avec de l’eau. | 2 | L’eau refroidit le combustible.`), 'Bloquer l’air, refroidir, ou retirer ce qui brûle ?'));
    q(2, 'bocal', (R) => { const t = R.int(3, 9) * 2, k = R.un([2, 3, 4]); return num(`Une bougie s’éteint après ${t} s sous un bocal de 1 L. Environ combien de secondes brûle-t-elle sous un bocal de ${k} L ?`, `${k} fois plus de dioxygène`, t * k, [[t, 'Il y a plus de dioxygène.'], [[t, k], 'Plus d’air : la bougie brûle plus longtemps.']], [[`${t} × ${k} = ${t * k}`, `${k} fois plus d’air`], `${t * k} s environ`], 's'); });
    q(2, 'pourquoi', (R) => qcm(R, `Pourquoi souffle-t-on sur des braises pour ranimer le feu ? | On apporte du dioxygène | On refroidit les braises > L’effet principal est l’apport d’air. | On apporte du diazote > Il ne sert pas à brûler. | Plus de comburant, plus de feu.
Pourquoi le bois en fines brindilles s’enflamme-t-il plus vite ? | Il est plus en contact avec l’air | Il contient plus d’énergie > C’est la même matière. | Il est plus lourd > Ce n’est pas la masse qui compte. | Plus de surface, plus de contact avec le dioxygène.
Pourquoi ne faut-il pas ouvrir une porte derrière laquelle il y a un feu ? | L’air apporté ravive le feu | La porte est trop lourde > Ce n’est pas le danger principal. | Le feu s’éteindrait trop vite > C’est le contraire. | On apporte du comburant.
Que libère toujours une combustion ? | De l’énergie thermique | Du dioxygène > Il est consommé. | De l’eau liquide > Pas toujours. | Elle chauffe.`, 'Combustible, comburant, chaleur.'));
    q(3, 'energie', (R) => { const [x, e] = R.un([['bois sec', 15], ['charbon', 30], ['essence', 44], ['méthane', 50]]), m = R.un([2, 5, 10, 20, 100]); return num(`La combustion de 1 g ${/^[e]/.test(x) ? 'd’' : 'de '}${x} libère ${e} kJ. Quelle énergie libèrent ${m} g, en kJ ?`, `${m} fois plus`, e * m, [[e, 'C’est pour 1 g.'], [[e, m], 'On multiplie.']], [[`${e} × ${m} = ${n(e * m)}`, 'kJ par g × g'], `${n(e * m)} kJ`], 'kJ'); });
    q(3, 'vf', (R) => vfl(R, `V | Une combustion est une transformation chimique. | De nouvelles espèces se forment.
F | Un feu peut brûler sans dioxygène, dans un placard bien fermé. | Il s’éteint quand le dioxygène est épuisé.
V | Sur de l’huile en feu, on pose un couvercle. | On bloque le dioxygène.
F | On verse de l’eau sur de l’huile en feu. | L’eau bout aussitôt et projette l’huile enflammée.`, 'Retirer un des trois éléments.'));
    S('prod');
    q(1, 'quoi', (R) => { const [x, f, k] = R.un([['Le méthane', 'CH₄', 2], ['Le propane', 'C₃H₈', 2], ['Le butane', 'C₄H₁₀', 2], ['Le carbone', 'C', 0], ['Le dihydrogène', 'H₂', 1]]), T = ['CO₂', 'H₂O', 'CO₂ et H₂O']; const e = ['Il ne contient que des C.', 'Il ne contient que des H.', 'Il contient des C et des H.'][k]; return ch(`${x} (${f}) brûle avec assez de dioxygène. Quels sont les produits ?`, 'C donne CO₂. H donne H₂O.', T[k], T.filter((_, i) => i !== k).map((y) => [y, e]), [e, T[k]]); });
    q(1, 'equation', (R) => { const L = [['du carbone', 'C + O₂ → CO₂', 'Un seul réactif contient du carbone : C.'], ['du méthane', 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', 'Le méthane est CH₄.'], ['du dihydrogène', '2 H₂ + O₂ → 2 H₂O', 'Le dihydrogène est H₂.']], x = R.un(L); return ch(`Quelle équation traduit la combustion ${x[0]} ?`, 'Cherche la formule du combustible.', x[1], L.filter((y) => y !== x).map((y) => [y[1], `C’est la combustion ${y[0]}.`]), [x[2], x[1]]); });
    q(2, 'masse', (R) => { const k = R.int(1, 10), [x, a, b, d, e] = R.un([['carbone', 12, 32, 'dioxyde de carbone', 44], ['dihydrogène', 2, 16, 'eau', 18], ['carbone', 3, 8, 'dioxyde de carbone', 11]]); return num(`${a} g de ${x} donnent ${e} g ${d === 'eau' ? 'd’' : 'de '}${d} en brûlant. Quelle masse ${d === 'eau' ? 'd’' : 'de '}${d} donnent ${a * k} g de ${x}, en g ?`, `${a * k} g, c’est combien de fois ${a} g ?`, e * k, k === 1 ? [[a, 'C’est la masse du combustible.']] : [[e, `C’est pour ${a} g.`], [a * k + b, 'Les masses sont proportionnelles.']], [[`${a * k} ÷ ${a} = ${k}`, 'combien de fois'], [`${e} × ${k} = ${e * k}`, 'même rapport'], `${e * k} g`], 'g'); });
    q(2, 'indice', (R) => qcm(R, `On place un verre froid au-dessus d’une flamme de gaz : de la buée apparaît. Que prouve-t-elle ? | La combustion forme de l’eau | Le gaz contient de l’eau liquide > L’eau se forme en brûlant. | L’air est trop froid > La buée vient de la combustion. | Le méthane contient des H.
On fait passer les gaz d’une bougie dans l’eau de chaux : elle se trouble. Que prouve-t-on ? | Il se forme du dioxyde de carbone | Il se forme du dioxygène > Il est consommé. | La bougie contient de la chaux > La chaux est dans le réactif du test. | La cire contient des C.
Du dihydrogène brûle. L’eau de chaux se trouble-t-elle ? | Non | Oui, toute combustion forme du CO₂ > Il faut des atomes C. | Oui, un peu > H₂ ne contient pas de C. | Sans carbone, pas de CO₂.`, 'Buée : eau. Eau de chaux : CO₂.'));
    q(3, 'voiture', (R) => { const a = R.un([100, 110, 120, 130, 150]), d = R.un([10, 20, 50, 100, 200]); return num(`Une voiture rejette ${a} g de CO₂ par kilomètre. Quelle masse rejette-t-elle sur ${d} km, en kg ?`, 'Calcule en grammes, puis convertis.', a * d / 1000, [[a * d, 'C’est en grammes.'], [a * d / 100, '1 kg = 1 000 g']], [[`${a} × ${d} = ${n(a * d)} g`, 'g par km × km'], [`${n(a * d)} ÷ 1 000 = ${n(a * d / 1000)}`, '1 000 g = 1 kg'], `${n(a * d / 1000)} kg`], 'kg'); });
    q(3, 'vf', (R) => vfl(R, `V | Brûler du dihydrogène ne forme pas de CO₂. | H₂ ne contient pas de carbone.
F | Le bois qui brûle ne forme que des cendres. | Surtout du CO₂ et de l’eau, sous forme de gaz.
V | La combustion de l’essence forme de l’eau. | L’essence contient des atomes H.
F | C + O₂ → CO₂ forme de l’eau. | Il n’y a pas d’hydrogène.`, 'Quels atomes dans le combustible ?'));
    S('dang');
    q(1, 'type', (R) => cat(R, (t) => `${t} Combustion complète ou incomplète ?`, ['Complète', 'Incomplète'], obj(`La flamme du gaz est bleue. | 0 | Il y a assez de dioxygène.
Il ne se forme que du CO₂ et de l’eau. | 0 | Il y a assez de dioxygène.
La flamme est jaune. | 1 | Le dioxygène manque.
Le fond de la casserole devient noir. | 1 | De la suie, donc du carbone, se forme.
Une fumée noire sort du moteur. | 1 | De la suie, donc du carbone, se forme.
Du monoxyde de carbone se forme. | 1 | Le dioxygène manque.`), 'Bleue ou jaune ?'));
    q(1, 'co', (R) => qcm(R, `Pourquoi le monoxyde de carbone est-il si dangereux ? | Il est mortel et on ne le sent pas | Il sent très mauvais > Il n’a pas d’odeur. | Il est bleu et opaque > Il est incolore. | Invisible et sans odeur.
Plusieurs personnes ont mal à la tête près d’un chauffe-eau. Que faire ? | Ouvrir, sortir et appeler les secours | Attendre que cela passe > Le CO peut tuer. | Fermer les fenêtres > Il faut aérer. | C’est peut-être le monoxyde de carbone.
Quelle est la formule du monoxyde de carbone ? | ${chi('CO')} | CO₂ > C’est le dioxyde. | C₂O > « mono » compte l’oxygène. | Un C et un O.`, 'CO : poison sans odeur.'));
    q(2, 'prevenir', (R) => qcm(R, `Pourquoi ne faut-il pas boucher les aérations d’une pièce avec un chauffage au gaz ? | Le dioxygène manquerait | L’air serait trop sec > Le danger est le CO. | Le gaz coûterait plus cher > Le danger est le CO. | Combustion incomplète : risque de CO.
Pourquoi n’utilise-t-on jamais un barbecue dans une maison ? | Il produit du monoxyde de carbone | Il produit trop de dioxygène > Il en consomme. | Il produit de l’ozone > Le danger est le CO. | C’est un poison invisible.
Une flamme de gaz passe du bleu au jaune. Que faut-il faire ? | Faire vérifier l’appareil et aérer | Augmenter le gaz > Il manque déjà du dioxygène. | Rien, c’est plus joli > Il peut se former du CO. | Le dioxygène manque.`, 'Il faut assez d’air.'));
    q(2, 'rapport', (R) => { const k = R.int(1, 12), m = R.int(0, 1); return num(`Pour brûler complètement 1 L de méthane, il faut 2 L de dioxygène, donc 10 L d’air. Combien de litres ${m ? 'd’air' : 'de dioxygène'} faut-il pour ${k + 1} L de méthane ?`, `${k + 1} fois plus`, (k + 1) * (m ? 10 : 2), [[(k + 1) * (m ? 2 : 10), m ? 'C’est le dioxygène seul.' : 'C’est le volume d’air.'], [m ? 10 : 2, 'C’est pour 1 L de méthane.']], [[`${k + 1} × ${m ? 10 : 2} = ${(k + 1) * (m ? 10 : 2)}`, 'pour chaque litre'], `${(k + 1) * (m ? 10 : 2)} L`], 'L'); });
    q(3, 'manque', (R) => { const a = R.int(2, 9), b = a * 2 + R.un([-3, -2, -1, 0, 1, 3]); const ok = b >= a * 2; return { ...ch(`1 L de méthane a besoin de 2 L de dioxygène. On a ${a} L de méthane et ${b} L de dioxygène. La combustion peut-elle être complète ?`, `Combien faut-il de dioxygène pour ${a} L ?`, ok ? 'Oui' : 'Non', [[ok ? 'Non' : 'Oui', `Il faut ${2 * a} L de dioxygène.`]], [[`${a} × 2 = ${2 * a} L`, 'dioxygène nécessaire'], [`${b} ${b > 2 * a ? '>' : b === 2 * a ? '=' : '<'} ${2 * a}`, ok ? 'assez' : 'pas assez'], ok ? 'Oui' : 'Non']), deux: 1 }; });
    q(3, 'vf', (R) => vfl(R, `F | On reconnaît le monoxyde de carbone à son odeur. | Il n’en a pas.
V | La suie est du carbone qui n’a pas brûlé. | Le dioxygène a manqué.
V | Une flamme de gaz bleue indique une combustion complète. | Il y a assez de dioxygène.
F | CO et CO₂ ont les mêmes dangers. | Le CO est un poison, le CO₂ réchauffe la planète.`, 'Assez de dioxygène ?'));
    S('clim');
    q(1, 'source', (R) => cat(R, (t) => `${t} Quel gaz à effet de serre est surtout rejeté ?`, ['CO₂', 'CH₄', 'N₂O'], obj(`Une centrale à charbon fonctionne. | 0 | Le charbon contient du carbone.
Des avions brûlent du kérosène. | 0 | C’est une combustion.
Une forêt est brûlée. | 0 | C’est une combustion.
Un troupeau de vaches digère. | 1 | La digestion produit du méthane.
Une conduite de gaz naturel fuit. | 1 | Le gaz naturel est du méthane.
Des rizières sont inondées. | 1 | Il s’y forme du méthane.
On répand des engrais azotés. | 2 | Les engrais contiennent de l’azote.`), 'Combustion, vaches ou engrais ?'));
    q(1, 'ordre', (R) => qcm(R, `Que fait la surface de la Terre quand le Soleil la chauffe ? | Elle émet des infrarouges | Elle émet des ultraviolets > Ce sont des infrarouges. | Elle n’émet rien > Tout corps chaud rayonne. | Une partie est absorbée par les gaz à effet de serre.
Que font les gaz à effet de serre ? | Ils absorbent des infrarouges venant du sol | Ils bloquent la lumière du Soleil > Elle traverse l’atmosphère. | Ils trouent la couche d’ozone > C’est un autre problème. | Ils en renvoient une partie vers le sol.
L’effet de serre est-il mauvais en soi ? | Non, sans lui la Terre serait gelée | Oui, il faudrait le supprimer > Il ferait −18 °C. | Oui, il n’existait pas avant les humains > Il est naturel. | C’est son augmentation qui pose problème.`, 'Soleil, sol, infrarouges, gaz.'));
    q(2, 'ecart', (R) => { const w = R.int(2, 6), k = R.un([[2, 'deux'], [4, 'quatre']]); return num(`Une personne rejette ${w} tonnes de CO₂ par an pour ses voyages en voiture. En covoiturage à ${k[1]}, on partage ce rejet. Combien de tonnes par personne ?`, `On divise par ${k[0]}.`, [w, k[0]], [[w * k[0], 'On partage.'], [w, 'C’est le rejet total.']], [[`${w} ÷ ${k[0]} = ${n(w / k[0])}`, `${k[1]} personnes`], `${n(w / k[0])} t`], 't'); });
    q(2, 'action', (R) => { const B = ['Isoler sa maison', 'Prendre le vélo au lieu de la voiture', 'Planter des arbres', 'Réparer au lieu de racheter', 'Manger moins de viande de bœuf'], r = R.un(B), W = R.melange([['Chauffer les fenêtres ouvertes', 'On consomme plus d’énergie.'], ['Brûler ses déchets dans le jardin', 'La combustion rejette du CO₂.'], ['Remplacer un train par un avion', 'L’avion rejette beaucoup plus de CO₂.'], ['Abattre une forêt', 'Les arbres absorbent du CO₂.'], ['Laisser tourner le moteur à l’arrêt', 'Le moteur rejette du CO₂.']]).slice(0, 3); return ch('Quelle action diminue les rejets de gaz à effet de serre ?', 'Moins brûler, moins consommer, plus d’arbres.', r, W, [r === 'Planter des arbres' ? 'En poussant, les arbres absorbent du CO₂.' : r === 'Manger moins de viande de bœuf' ? 'L’élevage des vaches rejette du méthane.' : 'On consomme moins d’énergie.', r]); });
    q(3, 'graph', (R) => { const P = [[0, 315], [20, 340], [40, 370], [60, 415]], k = R.int(1, 3), d = P[k][1] - P[0][1]; return { ...num(`<p>Voici la quantité de CO₂ dans l’air (en ppm) depuis 1960. De combien a-t-elle augmenté entre 1960 et ${1960 + P[k][0]} ?</p>${gx([60, 20, 10], [420, 20, 20, 300], 'années depuis 1960', 'CO₂ (ppm)', [P], [P[0], P[k]])}<p>Les points rouges valent ${P[0][1]} et ${P[k][1]} ppm.</p>`, 'Valeur à la fin − valeur au début', d, [[P[k][1], 'C’est la valeur à la fin.'], [P[k][1] + P[0][1], 'On soustrait.']], [[`${P[k][1]} − ${P[0][1]} = ${d}`, 'fin − début'], `${d} ppm`], 'ppm'), cle: 'g' + k }; });
    q(3, 'vf', (R) => vfl(R, `V | Le méthane est un gaz à effet de serre. | Il vient surtout de l’élevage et des fuites de gaz.
F | L’effet de serre et le trou de la couche d’ozone sont le même problème. | Ce sont deux problèmes différents.
V | La vapeur d’eau participe à l’effet de serre. | C’est le principal gaz naturel.
F | Sans effet de serre, il ferait plus chaud sur Terre. | Il ferait environ −18 °C.`, 'Infrarouges absorbés.'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
