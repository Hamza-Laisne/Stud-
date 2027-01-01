// Physique-chimie, 5e : Mélanges et corps purs
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, n, arr, tab, ch, num, cat, quel, qcm, part } = K;
  const CP = obj(`L’eau distillée | 0 | Une seule espèce chimique : l’eau.
Le fer pur | 0 | Une seule espèce chimique : le fer.
Le dioxygène | 0 | Une seule espèce chimique.
Le diazote | 0 | Une seule espèce chimique.
L’eau minérale | 1 | De l’eau et des minéraux.
L’air | 1 | Du diazote, du dioxygène et d’autres gaz.
Le lait | 1 | De l’eau, des matières grasses, des sucres…
Un « pur » jus d’orange | 1 | De l’eau, des sucres, des vitamines…
L’eau salée | 1 | De l’eau et du sel.`);
  const HO = obj(`L’eau sucrée, bien remuée | 0 | On ne distingue rien à l’œil nu.
Le sirop dans l’eau | 0 | On ne distingue rien à l’œil nu.
L’air pur | 0 | On ne distingue rien à l’œil nu.
L’eau boueuse | 1 | On voit la terre.
La vinaigrette | 1 | On voit l’huile.
La soupe de légumes avec des morceaux | 1 | On voit les morceaux.
L’eau et l’huile | 1 | On voit deux couches.`);
  const TE = ['Décantation', 'Filtration', 'Évaporation', 'Distillation', 'Chromatographie'];
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '5e', id: 'melanges-5e', code: 'mel5', titre: 'Mélanges et corps purs', intro: 'Reconnaître un mélange, séparer ses constituants, connaître l’air.', themes: [
    ['pure', 'Corps pur ou mélange', 'Combien d’espèces ?', 'une ou plusieurs', ['Corps pur : une seule espèce chimique.', 'Mélange : plusieurs espèces.', 'Homogène : on ne distingue rien à l’œil nu.'], ['L’eau minérale', ['eau + minéraux', 'plusieurs espèces'], ['on ne voit rien', 'homogène'], 'Mélange homogène'], '« 100 % pur jus » est un mélange.'],
    ['misc', 'Miscible ou non', 'Mélanger deux liquides', 'une ou deux couches', ['On agite, puis on laisse reposer.', 'Une seule phase : miscibles.', 'Deux couches : non miscibles. Le plus léger est au-dessus.'], ['Eau et huile', ['deux couches', 'après repos'], ['huile au-dessus', 'plus légère à volume égal'], 'Non miscibles'], 'Il faut attendre : juste après l’agitation, on ne peut pas conclure.'],
    ['sepa', 'Séparer', 'Choisir la technique', 'filtrer, distiller…', ['Solide visible : décanter ou filtrer.', 'Solide dissous : évaporer ou distiller.', 'Colorants : chromatographie.'], ['Récupérer l’eau de l’eau salée', ['faire bouillir', 'le sel reste'], ['refroidir la vapeur', 'elle redevient liquide'], 'Distillation'], 'Le sel dissous passe à travers un filtre.'],
    ['aira', 'L’air et les tests', 'Composition et réactifs', '78 %, 21 %, 1 %', ['Air : 78 % de diazote, 21 % de dioxygène, 1 % d’autres gaz.', 'Eau : le sulfate de cuivre blanc devient bleu.', 'Dioxyde de carbone : l’eau de chaux se trouble.'], ['Dioxygène dans 200 L d’air', ['21 L pour 100 L', '200 = 2 × 100'], ['2 × 21 = 42', ''], '42 L'], 'Le gaz le plus présent est le diazote.'],
  ] }, (q, S) => {
    S('pure');
    q(1, 'cp', (R) => cat(R, (t) => `${t} : corps pur ou mélange ?`, ['Corps pur', 'Mélange'], CP, 'Une ou plusieurs espèces chimiques ?'));
    q(1, 'hom', (R) => cat(R, (t) => `${t} : homogène ou hétérogène ?`, ['Homogène', 'Hétérogène'], HO, 'Distingue-t-on les constituants à l’œil nu ?'));
    q(2, 'trouve', (R) => quel(R, ['Lequel est un corps pur ?', 'Lequel est un mélange ?'], CP, 'Compte les espèces chimiques.'));
    q(2, 'modele', (R) => { const k = R.int(0, 1); return { ...ch(`<p>Une couleur représente une sorte de particule. Que montre ce modèle ?</p>${part('g', k ? ['#FFD43B', '#8FB3FF'] : ['#FFD43B'])}`, 'Combien de sortes de particules ?', k ? 'Un mélange de gaz' : 'Un gaz pur', [[k ? 'Un gaz pur' : 'Un mélange de gaz', k ? 'Il y a deux sortes de particules.' : 'Il y a une seule sorte de particules.'], ['Un solide', 'Les particules sont éloignées et en désordre.']], [k ? 'Deux sortes de particules.' : 'Une seule sorte de particules.', k ? 'Un mélange de gaz' : 'Un gaz pur']), cle: 'm' + k }; });
    q(3, 'etiquette', (R) => { const a = R.int(20, 90), b = R.int(5, 30), v = R.un([2, 3, 5]); return num(`<p>Étiquette d’une eau minérale, pour 1 L :</p>${tab([['Espèce', 'Masse (mg)'], ['Calcium', a], ['Magnésium', b]])}<p>Quelle masse totale de ces deux espèces y a-t-il dans ${v} L, en mg ?</p>`, 'Additionne, puis multiplie.', (a + b) * v, [[a + b, 'C’est pour 1 L.'], [a * v, 'Il manque le magnésium.']], [[`${a} + ${b} = ${a + b}`, 'pour 1 L'], [`${a + b} × ${v} = ${(a + b) * v}`, `pour ${v} L`], `${(a + b) * v} mg : c’est un mélange`], 'mg'); });
    q(3, 'vf', (R) => vfl(R, `F | Une eau limpide est forcément un corps pur. | L’eau salée est limpide.
V | Un mélange peut être homogène. | L’eau sucrée, par exemple.
F | Le jus « 100 % pur » est un corps pur en chimie. | Il contient beaucoup d’espèces.
V | Une eau potable contient des minéraux dissous. | Ce n’est pas un corps pur.`, 'Pur : une seule espèce.'));
    S('misc');
    q(1, 'obs', (R) => { const k = R.int(0, 1), [a, b] = R.un([['bleu', 'incolore'], ['vert', 'incolore'], ['rouge', 'jaune']]); return ch(`On agite un liquide ${a} et un liquide ${b}. Après dix minutes de repos, on voit ${k ? 'une seule phase' : 'deux couches'}. Que peut-on dire ?`, 'Compte les phases.', k ? 'Ils sont miscibles' : 'Ils ne sont pas miscibles', [[k ? 'Ils ne sont pas miscibles' : 'Ils sont miscibles', k ? 'Une seule phase : mélange homogène.' : 'Deux couches : mélange hétérogène.'], ['Il faut agiter encore', 'On a attendu : on peut conclure.']], [k ? 'Une seule phase : mélange homogène.' : 'Deux couches : mélange hétérogène.', k ? 'Ils sont miscibles' : 'Ils ne sont pas miscibles']); });
    q(1, 'dessus', (R) => { const L = [['L’huile', 0.9], ['L’eau', 1], ['Le white-spirit', 0.78], ['Le sirop d’érable', 1.33]], [a, b] = R.un([[0, 1], [2, 1]]).map((i) => L[i]); return { ...ch(`${a[0]} et ${b[0].charAt(0).toLowerCase() + b[0].slice(1)} ne sont pas miscibles. 1 mL pèse ${n(a[1])} g pour le premier et ${n(b[1])} g pour l’autre. Lequel est au-dessus ?`, 'Le plus léger à volume égal', a[0], [[b[0], `${n(a[1])} < ${n(b[1])} : l’autre est plus léger.`]], [[`${n(a[1])} < ${n(b[1])}`, 'masse de 1 mL'], a[0]]), deux: 1 }; });
    q(2, 'methode', (R) => qcm(R, `Pour tester si deux liquides sont miscibles, que fait-on après avoir agité ? | On laisse reposer | On filtre > Il n’y a pas de solide. | On chauffe > Ce n’est pas utile. | Il faut attendre pour observer.
On agite de l’eau et de l’huile et on regarde aussitôt : tout semble mélangé. Que conclure ? | Rien, il faut laisser reposer | Ils sont miscibles > Les gouttes vont se rassembler. | L’huile s’est dissoute > Elle va remonter. | On observe après repos.
De l’alcool et de l’eau forment une seule phase. Quel mot convient ? | Miscibles | Soluble > On emploie plutôt ce mot pour un solide. | Hétérogène > On ne distingue rien. | Deux liquides qui se mélangent sont miscibles.`, 'Agiter, reposer, observer.'));
    q(2, 'volumes', (R) => { const a = R.int(2, 5) * 10, b = R.int(2, 5) * 10; return num(`On verse ${a} mL d’eau et ${b} mL d’huile dans une éprouvette vide. Après repos, à quelle graduation se trouve la limite entre les deux, en mL ?`, 'Qui est en bas ?', a, [[b, 'L’huile est au-dessus.'], [a + b, 'C’est le haut du liquide.']].filter((x) => x[0] !== a), [['l’eau est en bas', 'plus lourde à volume égal'], [`limite : ${a} mL`, 'haut de l’eau'], `${a} mL`], 'mL'); });
    q(3, 'trois', (R) => { const L = R.melange([['A', 0.8], ['B', 1], ['C', 1.26], ['D', 0.92], ['E', 1.1]]).slice(0, 3), T = [...L].sort((x, y) => x[1] - y[1]).map((x) => x[0]); return ch(`<p>Trois liquides non miscibles :</p>${tab([['Liquide', 'Masse de 1 mL'], ...L.map((x) => [x[0], `${n(x[1])} g`])])}<p>Dans quel ordre se placent-ils, de haut en bas ?</p>`, 'Le plus léger est en haut.', T.join(', '), [[[...T].reverse().join(', '), 'C’est de bas en haut.'], [[T[1], T[0], T[2]].join(', '), `${T[0]} est plus léger que ${T[1]}.`]], ['Du plus léger au plus lourd, à volume égal.', T.join(', ')]); });
    q(3, 'vf', (R) => vfl(R, `V | Deux liquides non miscibles forment un mélange hétérogène. | On voit deux couches.
F | Le liquide au-dessus est toujours celui qu’on a versé en dernier. | C’est le plus léger à volume égal.
F | Deux liquides miscibles forment deux couches. | Une seule phase.
V | Le produit vaisselle aide l’huile et l’eau à se mélanger. | Il entoure les gouttes d’huile.`, 'Une phase ou deux ?'));
    S('sepa');
    q(1, 'technique', (R) => cat(R, (t) => `${t} Quelle technique utiliser ?`, TE, obj(`Laisser la terre tomber au fond de l’eau. | 0 | On laisse reposer.
Retenir des grains de sable avec un papier. | 1 | Le filtre retient les solides.
Récupérer le sel d’un marais salant. | 2 | L’eau part, le sel reste.
Obtenir de l’eau presque pure avec de l’eau de mer. | 3 | On fait bouillir, puis on refroidit la vapeur.
Séparer les colorants d’un feutre. | 4 | Les colorants montent plus ou moins haut dans le papier.`), 'Que veut-on récupérer ?'));
    q(1, 'role', (R) => qcm(R, `Après une filtration d’eau boueuse, où est la terre ? | Dans le filtre | Dans le bécher, sous le filtre > C’est l’eau qui passe. | Elle a disparu > Elle est retenue. | Le filtre retient les solides.
Comment appelle-t-on le liquide recueilli après une distillation ? | Le distillat | Le filtrat > C’est après une filtration. | Le soluté > C’est ce qui se dissout. | C’est de l’eau presque pure.
À quoi sert le réfrigérant dans une distillation ? | À rendre la vapeur liquide | À faire bouillir l’eau > C’est le chauffe-ballon. | À retenir le sel > Le sel reste dans le ballon. | On refroidit la vapeur : liquéfaction.`, 'Suis le trajet du liquide.'));
    q(2, 'filtre', (R) => qcm(R, `On filtre de l’eau salée limpide. Qu’obtient-on sous le filtre ? | De l’eau salée | De l’eau pure > Le sel dissous passe à travers le filtre. | Du sel > Il reste dissous. | Un filtre ne retient pas une espèce dissoute.
On évapore toute l’eau d’un verre d’eau sucrée. Que reste-t-il ? | Le sucre | Rien > Le sucre ne s’évapore pas. | De l’eau > Elle est partie. | Seule l’eau passe dans l’air.
Pourquoi ne choisit-on pas l’évaporation pour récupérer l’eau ? | L’eau part dans l’air | L’eau devient salée > Le sel reste. | L’eau se transforme en sel > Ce sont deux espèces. | On choisit la distillation.`, 'Le constituant est-il dissous ?'));
    q(2, 'chromato', (R) => { const k = R.int(2, 4), A = ['jaune', 'bleu', 'rouge', 'vert'].slice(0, k); return ch(`Sur une chromatographie, la tache d’un feutre noir se sépare en ${k} taches : ${A.slice(0, -1).join(', ')} et ${A[k - 1]}. Que peut-on dire de cette encre ?`, 'Une tache : une espèce colorée.', `C’est un mélange de ${k} colorants`, [['C’est un corps pur', `Il y a ${k} taches, donc ${k} colorants.`], ['Elle contient un colorant noir', 'Le noir vient du mélange des colorants.']], [[`${k} taches`, `${k} espèces colorées`], `C’est un mélange de ${k} colorants`]); });
    q(3, 'ordre', (R) => qcm(R, `On a un mélange de sable, de sel et d’eau. Comment récupérer le sable puis le sel ? | Filtrer, puis évaporer | Évaporer, puis filtrer > Sable et sel resteraient ensemble. | Filtrer deux fois > Le sel dissous passe toujours. | Le sable reste dans le filtre, puis l’eau s’en va.
Dans quel ordre rend-on l’eau d’une rivière potable ? | Dégrillage, décantation, filtration, désinfection | Désinfection, dégrillage, filtration, décantation > On tue les microbes à la fin. | Filtration, dégrillage, décantation, désinfection > Les gros déchets boucheraient le filtre. | Du plus gros au plus petit.
On a du sable et de la limaille de fer, à sec. Comment les séparer vite ? | Avec un aimant | Avec un filtre > Les deux grains sont retenus. | En chauffant > Aucun ne s’évapore. | Le fer est attiré, pas le sable.`, 'Une étape pour chaque constituant.'));
    q(3, 'vf', (R) => vfl(R, `F | Une eau filtrée est toujours potable. | Il peut rester des microbes.
V | Dans une distillation, le sel reste dans le ballon. | Seule l’eau se vaporise.
V | La décantation peut séparer deux liquides non miscibles. | Ils forment deux couches.
F | Un filtre retient le sucre dissous. | Il passe avec l’eau.`, 'Visible ou dissous ?'));
    S('aira');
    q(1, 'compo', (R) => { const k = R.int(1, 9), v = 100 * k, g = R.int(0, 1); return num(`Combien de litres de ${g ? 'dioxygène' : 'diazote'} y a-t-il dans ${v} L d’air sec ? (Air : 78 % de diazote, 21 % de dioxygène.)`, `${g ? 21 : 78} L pour 100 L`, (g ? 21 : 78) * k, [[(g ? 78 : 21) * k, `C’est le volume de ${g ? 'diazote' : 'dioxygène'}.`], k > 1 ? [g ? 21 : 78, 'C’est pour 100 L.'] : [100, 'C’est tout l’air.']], [[`${v} ÷ 100 = ${k}`, 'nombre de centaines'], [`${k} × ${g ? 21 : 78} = ${(g ? 21 : 78) * k}`, `${g ? 21 : 78} L pour 100 L`], `${(g ? 21 : 78) * k} L`], 'L'); });
    q(1, 'test', (R) => qcm(R, `On verse un liquide sur du sulfate de cuivre blanc : il devient bleu. Que contient le liquide ? | De l’eau | Du dioxyde de carbone > On le teste avec l’eau de chaux. | Du dioxygène > Ce test ne le montre pas. | Blanc → bleu : présence d’eau.
On fait barboter un gaz dans l’eau de chaux : elle se trouble. Quel est ce gaz ? | Le dioxyde de carbone | Le dioxygène > L’eau de chaux resterait limpide. | Le diazote > L’eau de chaux resterait limpide. | Trouble : dioxyde de carbone.
On verse de l’huile pure sur du sulfate de cuivre blanc. Que voit-on ? | Il reste blanc | Il devient bleu > Il faudrait de l’eau. | Il devient trouble > C’est l’eau de chaux qui se trouble. | L’huile ne contient pas d’eau.`, 'Sulfate de cuivre : eau. Eau de chaux : dioxyde de carbone.'));
    q(2, 'volume', (R) => { const k = R.int(1, 9), v = R.un([100, 1000]) * k; return num(`Un mélange d’air contient ${n(0.21 * v)} L de dioxygène. Quel est le volume total d’air ? (21 L de dioxygène pour 100 L d’air)`, 'Combien de fois 21 L ?', v, [[arr(0.21 * 0.21 * v), 'On remonte : on cherche l’air total.'], [0.78 * v, 'C’est le volume de diazote.']], [[`${n(0.21 * v)} ÷ 21 = ${n(v / 100)}`, 'nombre de fois 21 L'], [`${n(v / 100)} × 100 = ${n(v)}`, '100 L d’air à chaque fois'], `${n(v)} L`], 'L'); });
    q(2, 'choix', (R) => qcm(R, `Comment montrer que l’air que tu expires contient du dioxyde de carbone ? | Souffler dans de l’eau de chaux | Souffler sur du sulfate de cuivre > Ce test montre l’eau. | Souffler sur une flamme > Une flamme soufflée ne prouve rien. | L’eau de chaux se trouble.
Comment savoir si un sirop contient de l’eau ? | Une goutte sur du sulfate de cuivre anhydre | Une goutte dans l’eau de chaux > Ce test montre le dioxyde de carbone. | Le goûter > On ne goûte jamais au laboratoire. | La poudre blanche devient bleue.
Quel gaz est le plus présent dans l’air ? | Le diazote | Le dioxygène > 21 % seulement. | Le dioxyde de carbone > Beaucoup moins de 1 %. | 78 % de l’air.`, 'Un test pour chaque espèce.'));
    q(3, 'piece', (R) => { const a = R.int(3, 6), b = R.int(3, 5), h = 2.5, v = a * b * h * 1000, r = arr(v * 0.21); return num(`Une chambre mesure ${a} m sur ${b} m, avec 2,5 m de hauteur. Combien de litres de dioxygène contient-elle ? (1 m³ = 1 000 L ; 21 % de dioxygène)`, 'Volume en m³, puis en L, puis 21 %', r, [[v, 'C’est le volume d’air.'], [arr(r / 1000), 'C’est en m³.']], [[`${a} × ${b} × 2,5 = ${n(a * b * h)} m³`, 'volume de la pièce'], [`${n(a * b * h)} × 1 000 = ${n(v)} L`, '1 m³ = 1 000 L'], [`${n(v)} × 21 ÷ 100 = ${n(r)}`, '21 %'], `${n(r)} L`], 'L'); });
    q(3, 'vf', (R) => vfl(R, `F | On respire du dioxygène pur. | On respire de l’air : 21 % de dioxygène.
V | Le diazote est le gaz le plus présent dans l’air. | Environ 78 %.
F | Le dioxyde de carbone forme 21 % de l’air. | C’est le dioxygène.
V | L’air est un mélange homogène. | On ne distingue pas ses gaz.`, '78, 21, 1.'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
