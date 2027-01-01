// Physique-chimie, 6e : Les mélanges
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, n, ch, num, maj, cat, quel, qcm } = K;
  const ME = obj(`l’eau salée | 0 | On ne distingue pas le sel.
le sirop à l’eau | 0 | On voit un seul liquide.
le vinaigre | 0 | On voit un seul liquide.
l’air pur | 0 | On ne distingue pas les gaz.
l’eau et l’huile | 1 | On voit deux couches.
l’eau boueuse | 1 | On voit des grains de terre.
une salade de fruits | 1 | On voit les morceaux.
l’eau et le sable | 1 | On voit le sable au fond.
le jus d’orange avec pulpe | 1 | On voit la pulpe.`);
  const SO = obj(`le sel | 0 | L’eau devient salée et limpide.
le sucre | 0 | L’eau devient sucrée et limpide.
le sable | 1 | Il tombe au fond.
la craie en poudre | 1 | L’eau reste trouble.
la farine | 1 | L’eau reste trouble.
le poivre | 1 | On voit encore les grains.`);
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '6e', id: 'melanges-6e', code: 'mel6', titre: 'Les mélanges', intro: 'Reconnaître un mélange, le séparer, et calculer ce qui se dissout.', themes: [
    ['homo', 'Homogène ou hétérogène', 'Combien de choses voit-on ?', 'à l’œil nu', ['Hétérogène : on distingue plusieurs constituants.', 'Homogène : on n’en voit qu’un seul.', 'Miscibles : deux liquides qui forment un mélange homogène.'], ['Eau et huile', ['deux couches', 'on voit deux constituants'], 'Mélange hétérogène'], 'Homogène ne veut pas dire pur : l’eau salée est un mélange.'],
    ['sepa', 'Séparer', 'La bonne méthode', 'décanter, filtrer, évaporer', ['Décanter : laisser reposer.', 'Filtrer : retenir les grains.', 'Évaporer : récupérer un solide dissous.'], ['Récupérer le sel de l’eau de mer', ['le filtre laisse passer le sel dissous', 'filtrer ne suffit pas'], ['on évapore l’eau', 'le sel reste'], 'Évaporation'], 'Un filtre ne retient pas ce qui est dissous.'],
    ['diss', 'Dissoudre', 'Soluté, solvant, solution', 'masse conservée', ['Le soluté est dissous dans le solvant.', 'Masse de la solution = masse d’eau + masse de solide.', 'Solution saturée : le solide ne se dissout plus.'], ['20 g de sel dans 200 g d’eau', ['200 + 20 = 220', 'rien ne se perd'], '220 g'], 'Le sel dissous n’a pas disparu.'],
    ['air', 'L’air', 'Diazote et dioxygène', '78 % et 21 %', ['Dans 100 L d’air : 78 L de diazote.', '21 L de dioxygène.', '1 L d’autres gaz.'], ['Dioxygène dans 200 L d’air', ['200 L = 2 × 100 L', '2 fois plus'], ['2 × 21 = 42', 'par 100 L'], '42 L'], 'L’air contient surtout du diazote, pas du dioxygène.'],
  ] }, (q, S) => {
    S('homo');
    q(1, 'classer', (R) => cat(R, (t) => `${maj(t)} : ce mélange est-il homogène ou hétérogène ?`, ['Homogène', 'Hétérogène'], ME, 'Voit-on plusieurs choses à l’œil nu ?'));
    q(1, 'trouver', (R) => quel(R, ['Quel mélange est homogène ?', 'Quel mélange est hétérogène ?'], ME, 'Voit-on plusieurs choses à l’œil nu ?'));
    q(2, 'miscible', (R) => qcm(R, `On mélange de l’eau et du sirop, puis on attend : on voit un seul liquide. Que sont l’eau et le sirop ? | Miscibles | Non miscibles > On verrait deux couches. | Insolubles > Ce mot s’utilise pour un solide. | Ils forment un mélange homogène.
On mélange de l’eau et de l’huile, puis on attend : on voit deux couches. Que sont l’eau et l’huile ? | Non miscibles | Miscibles > On verrait un seul liquide. | Solubles > Ce mot s’utilise pour un solide. | Ils forment un mélange hétérogène.
On agite fort de l’eau et de l’huile. Que se passe-t-il après repos ? | Les deux couches reviennent | Le mélange reste homogène > L’eau et l’huile ne sont pas miscibles. | L’huile tombe au fond > L’huile est plus légère que l’eau, à volume égal. | L’agitation forme de petites gouttes, qui se regroupent ensuite.`, 'Que voit-on après repos ?'));
    q(2, 'pur', (R) => qcm(R, `L’étiquette d’une eau minérale indique du calcium et du magnésium. Cette eau est… | un mélange homogène | un corps pur > Elle contient aussi des minéraux. | un mélange hétérogène > On ne voit pas les minéraux. | On ne voit qu’un liquide, mais il y a plusieurs constituants.
On laisse s’évaporer l’eau du robinet : des traces blanches restent. Que peut-on conclure ? | L’eau du robinet est un mélange | L’eau du robinet est pure > De l’eau pure ne laisserait rien. | Le verre a fondu > Le verre ne fond pas à cette température. | Des minéraux étaient dissous.
Un liquide est limpide et transparent. Est-il forcément pur ? | Non, il peut contenir du sel dissous | Oui, on ne voit qu’une seule chose > L’eau salée est limpide, et c’est un mélange. | Oui, les mélanges sont toujours troubles > Un mélange homogène peut être limpide. | L’œil ne suffit pas.`, 'Pense à l’eau salée.'));
    q(3, 'trois', (R) => qcm(R, `On mélange de l’eau, de l’huile et du sable. Après repos, dans quel ordre les voit-on, de bas en haut ? | Sable, eau, huile | Sable, huile, eau > L’huile est au-dessus de l’eau. | Huile, eau, sable > Le sable tombe au fond. | Le plus lourd à volume égal est en bas.
On verse du sirop dans un verre qui contient de l’eau et de l’huile, puis on agite et on attend. Combien de couches voit-on ? | 2 | 1 > L’huile ne se mélange pas à l’eau. | 3 > Le sirop se mélange à l’eau. | L’eau et le sirop forment une seule couche.
On ajoute du sel et du sable dans l’eau, puis on agite. Que voit-on au fond ? | Le sable seulement | Le sel seulement > Le sel se dissout. | Rien > Le sable ne se dissout pas. | Le sel est soluble, pas le sable.`, 'Étudie les constituants un par un.'));
    q(3, 'vf', (R) => vfl(R, `F | Un mélange homogène est toujours un corps pur. | L’eau salée est homogène, et c’est un mélange.
V | L’air est un mélange. | Il contient surtout du diazote et du dioxygène.
V | Le lait semble homogène à l’œil nu. | On voit un seul liquide blanc.
F | L’huile coule au fond de l’eau. | Elle flotte au-dessus.
V | On peut classer un mélange en regardant à l’œil nu. | C’est le critère utilisé.`, 'Cherche un exemple.'));
    S('sepa');
    q(1, 'methode', (R) => cat(R, (t) => `${t} Quelle méthode choisir ?`, ['Décantation', 'Filtration', 'Évaporation', 'Aimantation'], obj(`On laisse la terre tomber au fond de l’eau. | 0 | On laisse reposer.
On veut séparer l’eau et l’huile dans une ampoule. | 0 | Les deux couches se forment au repos.
On veut retenir le marc de café. | 1 | Le filtre retient les grains.
On veut enlever la pulpe d’un jus. | 1 | Le filtre retient la pulpe.
On veut récupérer le sel d’une eau salée. | 2 | L’eau s’en va, le sel reste.
On veut récupérer le sucre d’une eau sucrée. | 2 | L’eau s’en va, le sucre reste.
On veut séparer de la limaille de fer et du sel. | 3 | L’aimant attire le fer.`), 'Le constituant est-il visible, dissous, ou en fer ?'));
    q(1, 'filtrat', (R) => qcm(R, `On filtre de l’eau boueuse. Que trouve-t-on dans le filtre ? | La terre | L’eau > Elle passe à travers. | Rien > Les grains de terre sont retenus. | Les grains sont plus gros que les trous.
On filtre un mélange d’eau salée et de sable. Que trouve-t-on dans le récipient, sous le filtre ? | De l’eau salée | De l’eau pure > Le sel dissous passe à travers le filtre. | Du sable > Il reste dans le filtre. | Le sel est dissous : il passe.
On filtre du café moulu dans l’eau chaude. Qu’est-ce qui reste dans le filtre ? | Le marc | Le café liquide > Il passe à travers. | L’eau > Elle passe à travers. | Le marc est fait de grains solides.`, 'Les trous du filtre sont très petits.'));
    q(2, 'ampoule', (R) => qcm(R, `Dans une ampoule à décanter, il y a de l’eau et de l’huile. On ouvre le robinet : que recueille-t-on en premier ? | L’eau | L’huile > Elle est au-dessus. | Un mélange des deux > Les couches sont séparées. | Le robinet est en bas, et l’eau est en bas.
Quand faut-il fermer le robinet de l’ampoule à décanter ? | Quand le liquide du bas est sorti | Quand tout est sorti > Les deux liquides seraient à nouveau mélangés. | Tout de suite > Rien ne serait séparé. | Le liquide du haut reste dans l’ampoule.
Peut-on séparer l’eau et le sirop avec une ampoule à décanter ? | Non, ils sont miscibles | Oui, le sirop est coloré > La couleur ne compte pas : il n’y a pas deux couches. | Oui, en attendant longtemps > Ils restent mélangés. | Il n’y a qu’une seule couche.`, 'Où est le robinet ? Où sont les couches ?'));
    q(2, 'marais', (R) => { const k = R.int(25, 35), v = R.int(2, 12); return num(`1 L d’eau de mer contient ${k} g de sel. On laisse s’évaporer ${v} L d’eau de mer. Quelle masse de sel récupère-t-on ?`, 'Le sel ne s’évapore pas.', k * v, [[k, `C’est pour 1 L.`], [k + v, 'On multiplie.']], [[`${v} × ${k} = ${k * v}`, `${k} g par litre`], `${k * v} g`], 'g'); });
    q(3, 'ordre', (R) => qcm(R, `On a un mélange de sel, de sable et de limaille de fer. Dans quel ordre tout séparer ? | Aimant, ajouter de l’eau, filtrer, évaporer | Filtrer, puis aimant > Sans eau, le filtre ne sépare pas les solides. | Ajouter de l’eau, évaporer, aimant > Évaporer d’abord remélange le sel et le sable. | On retire le fer, on dissout le sel, on retient le sable, puis on récupère le sel.
On a un mélange de sable et de sel. Comment récupérer le sable propre, puis le sel ? | Ajouter de l’eau, filtrer, évaporer | Filtrer, ajouter de l’eau > Sans eau, rien ne passe dans le filtre. | Évaporer, filtrer > Il n’y a pas encore d’eau. | Le sel se dissout, pas le sable.
On veut de l’eau claire à partir d’eau boueuse, le plus vite possible. Que faire ? | Laisser reposer, puis filtrer | Filtrer plusieurs fois l’eau très boueuse > Le filtre se bouche vite. | Évaporer l’eau > On perd l’eau. | La décantation enlève d’abord le plus gros.`, 'Une propriété à la fois.'));
    q(3, 'vf', (R) => vfl(R, `F | Une eau filtrée et limpide est toujours potable. | Elle peut contenir des microbes ou des produits dissous.
F | Un filtre retient le sel dissous. | Le sel passe avec l’eau.
V | L’évaporation fait perdre l’eau. | Elle part dans l’air.
V | La décantation demande d’attendre. | Les grains tombent lentement.
F | Un aimant sépare le sel et le sable. | Aucun des deux ne contient de fer.`, 'Imagine l’expérience.'));
    S('diss');
    q(1, 'soluble', (R) => cat(R, (t) => `On verse ${t} dans l’eau et on agite. Ce solide est-il soluble ?`, ['Soluble', 'Insoluble'], SO, 'L’eau devient-elle limpide ?'));
    q(1, 'masse', (R) => { const e = R.int(4, 20) * 25, s = R.int(3, 24); return num(`On dissout ${s} g de sel dans ${e} g d’eau. Quelle est la masse de la solution ?`, 'Rien ne se perd.', e + s, [[e, 'Le sel dissous est toujours là.'], [e - s, 'On ajoute les masses.']], [[`${e} + ${s} = ${e + s}`, 'eau + sel'], `${e + s} g`], 'g'); });
    q(2, 'mots', (R) => { const [a, b] = R.un([['sucre', 'eau'], ['sel', 'eau']]), k = R.int(0, 2), r = [`Le ${a}`, `L’${b}`, `L’eau ${a === 'sel' ? 'salée' : 'sucrée'}`], N0 = ['soluté', 'solvant', 'la solution'], e = ['Le soluté est le solide que l’on dissout.', 'Le solvant est le liquide qui dissout.', 'La solution est le mélange obtenu.']; return ch(`On dissout du ${a} dans de l’${b}. Quel est le nom ${['du soluté', 'du solvant', 'de la solution'][k]} ?`, 'Soluté : solide. Solvant : liquide.', r[k], r.filter((_, j) => j !== k).map((x) => [x, e[r.indexOf(x)]]), [e[k], r[k]]); });
    q(2, 'soustraire', (R) => { const e = R.int(4, 20) * 50, s = R.int(5, 40); return num(`Une solution sucrée a une masse de ${e + s} g. Elle contient ${e} g d’eau. Quelle masse de sucre contient-elle ?`, 'solution = eau + sucre', s, [[2 * e + s, 'Il faut soustraire.'], [e + s, 'C’est la masse de la solution.']], [[`${e + s} − ${e} = ${s}`, 'solution − eau'], `${s} g`], 'g'); });
    q(3, 'sature', (R) => { const k = R.int(1, 5), M0 = 36 * k, d = R.int(3, 25); return num(`Dans 100 mL d’eau, on peut dissoudre au maximum 36 g de sel. On verse ${M0 + d} g de sel dans ${k * 100} mL d’eau. Quelle masse de sel reste au fond ?`, 'Combien de sel peut-on dissoudre dans ce volume ?', d, k > 1 ? [[M0, 'C’est la masse dissoute.'], [M0 + d - 36, `36 g, c’est pour 100 mL. Ici, il y a ${k * 100} mL.`]] : [[M0, 'C’est la masse dissoute.'], [0, 'La solution est saturée.']], [[`${k} × 36 = ${M0}`, `maximum pour ${k * 100} mL`], [`${M0 + d} − ${M0} = ${d}`, 'versé − dissous'], `${d} g`], 'g'); });
    q(3, 'vf', (R) => vfl(R, `F | Quand le sucre se dissout, il disparaît. | L’eau est sucrée et sa masse a augmenté.
V | Une solution saturée ne peut plus dissoudre de sel. | Le sel ajouté reste au fond.
V | Il faut plus d’eau pour dissoudre plus de sel. | C’est proportionnel.
F | Le sable est un soluté dans l’eau. | Il ne se dissout pas.
F | Dissoudre, c’est fondre. | Fondre demande de la chaleur, dissoudre demande un solvant.`, 'Pense au goût et à la masse.'));
    S('air');
    q(1, 'compo', (R) => qcm(R, `Quel est le gaz le plus abondant dans l’air ? | Le diazote | Le dioxygène > Il n’y en a que 21 %. | Le dioxyde de carbone > Il y en a moins de 1 %. | 78 L dans 100 L d’air.
Quel gaz de l’air est indispensable pour respirer ? | Le dioxygène | Le diazote > On le respire, mais le corps ne l’utilise pas. | Le méthane > Il y en a très peu. | Il représente 21 % de l’air.
Quel gaz est un gaz à effet de serre ? | Le dioxyde de carbone | Le diazote > Il ne retient pas la chaleur. | Le dioxygène > Il ne retient pas la chaleur. | Il retient une partie de la chaleur près de la Terre.`, '78 %, 21 %, et le reste.'));
    q(1, 'cent', (R) => { const k = R.int(2, 9), o = R.int(0, 1), g = o ? 21 : 78; return num(`Dans 100 L d’air, il y a ${g} L de ${o ? 'dioxygène' : 'diazote'}. Combien de litres de ${o ? 'dioxygène' : 'diazote'} y a-t-il dans ${k * 100} L d’air ?`, `${k * 100} L, c’est ${k} fois 100 L.`, k * g, [[g, 'C’est pour 100 L.'], [k * (99 - g), 'C’est l’autre gaz.']], [[`${k} × ${g} = ${k * g}`, `${k} fois 100 L`], `${k * g} L`], 'L'); });
    q(2, 'boite', (R) => { const v = R.un([10, 20, 30, 50]), o = R.int(0, 1), g = o ? 21 : 78; return num(`Une boîte fermée contient ${v} L d’air. Quel volume de ${o ? 'dioxygène' : 'diazote'} contient-elle ? (${g} L pour 100 L d’air)`, `${g} %`, v * g / 100, [[g, `C’est pour 100 L. Ici, il y a ${v} L.`], [v * g, 'Il faut diviser par 100.']], [[`${v} × ${g} ÷ 100`, `${g} L pour 100 L`], `${n(v * g / 100)} L`], 'L'); });
    q(2, 'diagramme', (R) => qcm(R, `Dans une classe, l’air contient 21 % de dioxygène. Après une heure fenêtres fermées, que devient ce pourcentage ? | Il baisse un peu | Il augmente > Les élèves consomment du dioxygène. | Il ne change pas > Les élèves respirent. | La respiration consomme du dioxygène.
On recouvre une bougie allumée avec un bocal. Pourquoi s’éteint-elle ? | Le dioxygène vient à manquer | Le diazote vient à manquer > La bougie n’utilise pas le diazote. | Le bocal est froid > Ce n’est pas la raison. | Brûler consomme du dioxygène.
Une bouteille « vide » est ouverte, puis plongée à l’envers dans l’eau. Pourquoi l’eau n’entre-t-elle presque pas ? | L’air occupe déjà la place | La bouteille est trop légère > Ce n’est pas une question de masse. | L’eau ne va pas dans le verre > L’eau entre si l’air peut sortir. | L’air est de la matière.`, 'L’air est un mélange de gaz.'));
    q(3, 'chambre', (R) => { const a = R.int(3, 5), b = R.int(3, 6), h = 2.5, v = a * b * h; return num(`Une chambre mesure ${a} m sur ${b} m, avec une hauteur de 2,5 m. Quel est le volume d’air, en m³ ?`, 'volume = longueur × largeur × hauteur', v, [[a * b, 'C’est l’aire du sol.'], [a + b + h, 'On multiplie.']], [[`${a} × ${b} = ${a * b}`, 'aire du sol'], [`${a * b} × 2,5 = ${n(v)}`, '× hauteur'], `${n(v)} m³`], 'm³'); });
    q(3, 'vf', (R) => vfl(R, `F | L’air est du dioxygène pur. | Il contient surtout du diazote.
V | Sans effet de serre, la Terre serait très froide. | Il ferait environ −18 °C en moyenne.
V | L’air a une masse. | 1 L d’air a une masse d’environ 1,2 g.
F | L’air que l’on expire ne contient plus de dioxygène. | Il en contient encore environ 16 %.`, 'L’air est de la matière.'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
