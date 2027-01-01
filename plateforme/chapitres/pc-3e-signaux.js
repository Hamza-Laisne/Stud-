// Physique-chimie, 3e : Signaux et information
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, n, arr, frac, ch, num, cat, qcm } = K;
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '3e', id: 'signaux-3e', code: 'sig3', titre: 'Signaux et information', intro: 'Mesurer une distance avec un écho, coder un message, protéger ses oreilles.', themes: [
    ['echo', 'Mesurer par l’écho', 'Aller et retour', `d = ${frac('v × t', '2')}`, ['Le signal fait l’aller et le retour.', 'Distance = vitesse × durée ÷ 2.', 'Son : 340 m/s dans l’air, 1 500 m/s dans l’eau. Lumière : 300 000 km/s.'], ['Sonar : écho au bout de 0,4 s', ['1 500 × 0,4 = 600 m', 'aller et retour'], ['600 ÷ 2 = 300', 'aller seul'], '300 m'], 'N’oublie pas de diviser par 2.'],
    ['rayo', 'Ondes et rayonnements', 'Visibles ou non', 'radio, IR, UV, X', ['Radio : communiquer. Micro-ondes : chauffer, téléphoner.', 'Infrarouge : chaleur, télécommande. Ultraviolet : bronzage.', 'Rayons X : voir les os. Le son a besoin de matière.'], ['Une radio du bras', ['traverse la peau, pas les os', 'rayons X'], 'Rayons X'], 'Les ondes radio ne sont pas du son.'],
    ['nume', 'Coder l’information', 'Bits et octets', '1 octet = 8 bits', ['Numérique : des 0 et des 1.', 'Avec n bits : 2 × 2 × … (n fois) possibilités.', 'Durée = taille ÷ débit, dans la même unité.'], ['3 bits', ['2 × 2 × 2 = 8', 'une multiplication par bit'], '8 messages différents'], 'Mo et Mbit/s ne sont pas la même unité : × 8.'],
    ['risq', 'Fréquence et risques', 'Entendre, se protéger', '20 à 20 000 Hz', ['En dessous de 20 Hz : infrason. Au-dessus de 20 000 Hz : ultrason.', 'Danger pour l’oreille à partir de 80 dB, selon la durée.', '+ 3 dB : durée permise divisée par 2.'], ['Un signal de 40 000 Hz', ['40 000 > 20 000', 'au-dessus de la limite'], 'Ultrason'], 'Un bruit peut abîmer l’oreille sans faire mal.'],
  ] }, (q, S) => {
    S('echo');
    q(1, 'sonar', (R) => { const k = R.int(0, 1), v = k ? 1500 : 340, t = R.un(k ? [0.2, 0.4, 0.6, 1, 2] : [0.1, 0.5, 1, 2, 3]), d = arr(v * t / 2); return num(k ? `Un sonar reçoit l’écho du fond ${n(t)} s après l’émission. Le son va à 1 500 m/s dans l’eau. Quelle est la profondeur, en m ?` : `On crie face à une falaise. L’écho revient au bout de ${n(t)} s. Le son va à 340 m/s. À quelle distance est la falaise, en m ?`, 'v × t ÷ 2', d, [[arr(v * t), 'C’est l’aller et le retour.'], [arr(v / t), 'On multiplie, puis on divise par 2.']].filter((e) => e[0] !== d), [[`${n(v)} × ${n(t)} = ${n(arr(v * t))} m`, 'aller et retour'], [`${n(arr(v * t))} ÷ 2 = ${n(d)}`, 'aller seul'], `${n(d)} m`], 'm'); });
    q(1, 'appareil', (R) => cat(R, (t) => `${t} Quel signal utilise cet appareil ?`, ['Des ultrasons', 'Des ondes radio', 'De la lumière'], obj(`Le sonar d’un bateau. | 0 | Le son se propage très bien dans l’eau.
L’échographie d’un bébé. | 0 | Les ultrasons traversent le corps sans danger.
Le radar d’un aéroport. | 1 | Elles vont vite et loin.
Le Wi-Fi. | 1 | Elles traversent les murs.
Le télémètre laser d’un maçon. | 2 | Un laser émet de la lumière.
La fibre optique. | 2 | La lumière est guidée dans le verre.
Une chauve-souris qui chasse. | 0 | Elle écoute l’écho de ses cris.`), 'Son, radio ou lumière ?'));
    q(2, 'duree', (R) => { const k = R.int(0, 1), v = k ? 1500 : 340, d = R.un(k ? [150, 300, 750, 1500, 3000] : [34, 170, 340, 680]), t = 2 * d / v; return num(k ? `Un banc de poissons est à ${n(d)} m sous un bateau. Le son va à 1 500 m/s. Au bout de combien de secondes revient l’écho ?` : `Un mur est à ${d} m. Le son va à 340 m/s. Au bout de combien de secondes entend-on l’écho ?`, 'Distance aller et retour ÷ vitesse', t, [[t / 2, 'Le son fait l’aller et le retour.'], [arr(v / (2 * d), 3), 'Distance ÷ vitesse.']].filter((e) => e[0] !== t), [[`2 × ${n(d)} = ${n(2 * d)} m`, 'aller et retour'], [`${n(2 * d)} ÷ ${n(v)} = ${n(t)}`, 'd ÷ v'], `${n(t)} s`], 's'); });
    q(2, 'milli', (R) => { const d = R.un([3, 6, 7.5, 15, 1.5, 0.75]), v = 1500, m = 2 * d / v * 1000; return num(`En échographie, les ultrasons vont à 1 500 m/s. L’écho revient au bout de ${n(m)} ms. Quelle distance sépare la sonde de l’obstacle, en m ?`.replace('En échographie, les', 'Dans l’eau, les'), '1 ms = 0,001 s', d, [[2 * d, 'C’est l’aller et le retour.'], [d * 1000, 'Convertis les ms en s.']], [[`${n(m)} ms = ${n(m / 1000)} s`, '÷ 1 000'], [`1 500 × ${n(m / 1000)} = ${n(2 * d)} m`, 'aller et retour'], [`${n(2 * d)} ÷ 2 = ${n(d)}`, 'aller seul'], `${n(d)} m`], 'm'); });
    q(3, 'lune', (R) => { const [x, t, d] = R.un([['la Lune', 2.56, 384000], ['un satellite', 0.24, 36000], ['un avion', 0.0004, 60], ['un astéroïde', 20, 3000000], ['Vénus', 300, 45000000]]); return num(`Un signal radio (300 000 km/s) envoyé vers ${x} revient au bout de ${n(t)} s. À quelle distance est-ce, en km ?`, 'v × t ÷ 2', d, [[2 * d, 'C’est l’aller et le retour.'], [d * 1000, 'La vitesse est en km/s.']], [[`300 000 × ${n(t)} = ${n(2 * d)} km`, 'aller et retour'], [`${n(2 * d)} ÷ 2 = ${n(d)}`, 'aller seul'], `${n(d)} km`], 'km'); });
    q(3, 'vf', (R) => vfl(R, `V | Un écho met 2 fois plus de temps si l’obstacle est 2 fois plus loin. | La durée est proportionnelle à la distance.
F | Un sonar peut mesurer la distance Terre-Lune. | Le son ne se propage pas dans le vide.
V | À distance égale, un radar reçoit son écho bien plus vite qu’un sonar. | Les ondes radio vont à la vitesse de la lumière.
F | La durée mesurée par un sonar est celle de l’aller seul. | Aller et retour.`, 'Aller et retour.'));
    S('rayo');
    q(1, 'usage', (R) => cat(R, (t) => `${t} Quel rayonnement est utilisé ?`, ['Infrarouge', 'Ultraviolet', 'Rayons X', 'Ondes radio'], obj(`Voir une fracture du bras. | 2 | Il traverse la peau mais pas les os.
Contrôler une valise à l’aéroport. | 2 | Il traverse le tissu, pas le métal.
Une caméra qui voit les corps chauds la nuit. | 0 | Un corps chaud en émet.
Une télécommande de télévision. | 0 | Elle en émet à chaque appui.
Attraper un coup de soleil. | 1 | Il abîme la peau.
Vérifier un billet qui brille sous une lampe noire. | 1 | La lampe noire en émet.
Écouter la FM en voiture. | 3 | L’antenne les reçoit.
Connecter une manette en Bluetooth. | 3 | Elles passent sans fil.`), 'Chaleur, peau, os, sans fil ?'));
    q(1, 'support', (R) => cat(R, (t) => `${t} Ce signal peut-il traverser le vide ?`, ['Oui', 'Non'], obj(`La lumière d’une étoile. | 0 | La lumière n’a pas besoin de matière.
Un message radio vers une sonde spatiale. | 0 | Les ondes radio n’ont pas besoin de matière.
La chaleur du Soleil. | 0 | C’est un rayonnement.
Le son d’une explosion. | 1 | Le son a besoin de matière.
Des ultrasons. | 1 | C’est du son, il faut de la matière.
La voix d’un astronaute sans radio. | 1 | Le son a besoin de matière.`), 'Son, ou rayonnement ?'));
    q(2, 'chaine', (R) => qcm(R, `Dans un appel téléphonique, quel est le premier émetteur ? | La voix de celui qui parle | L’oreille de celui qui écoute > C’est le dernier récepteur. | L’antenne > Elle relaie le signal. | Le micro convertit ensuite le son en signal électrique.
Que fait le micro d’un téléphone ? | Il convertit un son en signal électrique | Il convertit un signal électrique en son > C’est le haut-parleur. | Il amplifie la lumière > Il capte du son. | Puis l’antenne émet des ondes radio.
Pourquoi la fibre optique est-elle si rapide ? | L’information voyage avec de la lumière | Le verre est froid > La température n’y est pour rien. | Elle est très courte > Elle peut traverser les océans. | Et elle transporte énormément de bits par seconde.
Pourquoi le médecin sort-il pendant une radio ? | Il en ferait trop dans une année | Les rayons X sont très bruyants > Ils ne font pas de bruit. | Il gênerait l’image > C’est pour sa santé. | Chaque dose compte, et elles s’ajoutent.`, 'Émetteur, transmission, récepteur.'));
    q(2, 'temps', (R) => { const d = R.un([300, 600, 1500, 3000, 6000]), k = d / 300000 * 1000; return num(`Un message radio parcourt ${n(d)} km à 300 000 km/s. Combien de millisecondes met-il ?`, 'd ÷ v, puis × 1 000', k, [[k / 1000, 'C’est en secondes.'], [arr(300000 / d), 'Distance ÷ vitesse.']].filter((e) => e[0] !== k), [[`${n(d)} ÷ 300 000 = ${n(k / 1000)} s`, 'd ÷ v'], [`${n(k / 1000)} × 1 000 = ${n(k)}`, 'en ms'], `${n(k)} ms`], 'ms'); });
    q(3, 'concert', (R) => { const d = R.un([34, 68, 102, 170]), D = R.un([300, 600, 900]), t = d / 340, r = D / 300000; return ch(`Un concert passe en direct à la radio. Le public est à ${d} m de la scène, un auditeur est à ${D} km et écoute à la radio. Qui entend la note en premier ?`, 'Calcule les deux durées.', 'L’auditeur à la radio', [['Le public', `Le son met ${n(t)} s, la radio ${n(r)} s.`], ['Les deux en même temps', `Le son met ${n(t)} s, la radio ${n(r)} s.`]], [[`${d} ÷ 340 = ${n(t)} s`, 'son'], [`${D} ÷ 300 000 = ${n(r)} s`, 'radio'], 'L’auditeur à la radio']); });
    q(3, 'vf', (R) => vfl(R, `F | Les ondes radio sont des sons que l’on n’entend pas. | Ce sont des rayonnements, comme la lumière.
V | Un corps chaud émet des infrarouges, même dans le noir. | Une caméra thermique les voit.
V | On porte un tablier de plomb pour se protéger des rayons X. | Ils traversent mal le plomb.
F | Tous les rayonnements sont dangereux. | La lumière visible ordinaire ne l’est pas.`, 'Rayonnement ou son ?'));
    S('nume');
    q(1, 'nombre', (R) => { const b = R.int(2, 8), r = 2 ** b; return num(`Combien de messages différents peut-on coder avec ${b} bits ?`, 'Une multiplication par 2 pour chaque bit', r, [[2 * b, `C’est 2 multiplié par lui-même ${b} fois.`], [b * b, `C’est 2 multiplié par lui-même ${b} fois.`]].filter((e) => e[0] !== r), [[`${Array(b).fill('2').join(' × ')} = ${r}`, '0 ou 1 à chaque bit'], `${r} messages`], ''); });
    q(1, 'type', (R) => cat(R, (t) => `${t} Analogique ou numérique ?`, ['Analogique', 'Numérique'], obj(`Un disque vinyle. | 0 | Le sillon varie de façon continue.
Un thermomètre à liquide. | 0 | Le niveau varie de façon continue.
Une montre à aiguilles sans à-coups. | 0 | Les aiguilles avancent de façon continue.
Un fichier MP3. | 1 | Il est fait de 0 et de 1.
Une photo de téléphone. | 1 | Elle est codée avec des bits.
Un code QR. | 1 | Chaque case est noire ou blanche.`), 'Continu, ou des 0 et des 1 ?'));
    q(2, 'octets', (R) => { const k = R.int(0, 1), o = R.un([5, 10, 20, 100, 250]); return k ? num(`Un fichier pèse ${o} octets. Combien de bits contient-il ?`, '1 octet = 8 bits', 8 * o, [[o / 8, 'On multiplie par 8.'], [o * 10, 'Un octet fait 8 bits, pas 10.']], [[`${o} × 8 = ${8 * o}`, '8 bits par octet'], `${8 * o} bits`], 'bits') : num(`Un message contient ${8 * o} bits. Combien d’octets cela fait-il ?`, '1 octet = 8 bits', o, [[64 * o, 'On divise par 8.'], [0.8 * o, 'Un octet fait 8 bits, pas 10.']], [[`${8 * o} ÷ 8 = ${o}`, '8 bits par octet'], `${o} octets`], 'octets'); });
    q(2, 'debit', (R) => { const t = R.un([4, 8, 10, 20]), d = R.un([20, 50, 100, 200]), T = t * d; return num(`On télécharge ${n(T)} Mbit avec un débit de ${d} Mbit/s. Combien de secondes cela dure-t-il ?`, 'Taille ÷ débit', t, [[T * d, 'On divise.'], [T - d, 'On divise.']], [[`${n(T)} ÷ ${d} = ${t}`, 'taille ÷ débit'], `${t} s`], 's'); });
    q(3, 'film', (R) => { const d = R.un([100, 200, 400, 50]), t = R.un([8, 16, 40, 80]), M = d * t / 8; return num(`Un fichier de ${n(M)} Mo (mégaoctets) est téléchargé à ${d} Mbit/s (mégabits par seconde). Combien de secondes faut-il ?`, 'Convertis les octets en bits.', t, [[t / 8, 'Convertis les Mo en Mbit : × 8.'], [M * d, 'On divise.']], [[`${n(M)} × 8 = ${n(M * 8)} Mbit`, '1 octet = 8 bits'], [`${n(M * 8)} ÷ ${d} = ${t}`, 'taille ÷ débit'], `${t} s`], 's'); });
    q(3, 'bits', (R) => { const [x, N] = R.un([['les 26 lettres de l’alphabet', 26], ['les 7 jours de la semaine', 7], ['les 12 mois', 12], ['100 élèves', 100], ['50 niveaux de gris', 50], ['30 élèves d’une classe', 30]]), b = Math.ceil(Math.log2(N)); return num(`Combien de bits faut-il au minimum pour donner un code différent à ${x.replace('les 26', 'chacune des 26').replace('les 7', 'chacun des 7').replace('les 12', 'chacun des 12').replace(/^(100|50|30) /, 'chacun des $1 ').replace('des 50', 'des 50')} ?`, `Il faut au moins ${N} codes.`, b, [[b - 1, `Avec ${b - 1} bits, on a seulement ${2 ** (b - 1)} codes.`], [N, 'Chaque bit double le nombre de codes.']], [[`${b - 1} bits : ${2 ** (b - 1)} codes`, 'pas assez'], [`${b} bits : ${2 ** b} codes`, 'assez'], `${b} bits`], ''); });
    q(3, 'vf', (R) => vfl(R, `V | Ajouter un bit double le nombre de codes possibles. | Chaque code peut finir par 0 ou par 1.
F | 1 Mo est plus petit que 1 Mbit. | 1 Mo = 8 Mbit.
V | On peut copier un fichier numérique sans rien perdre. | On recopie exactement les 0 et les 1.
F | Un octet peut coder 8 messages différents. | 8 bits : 256 messages.`, '2 possibilités par bit.'));
    S('risq');
    q(1, 'domaine', (R) => { const f = R.un([5, 10, 15, 50, 440, 1000, 8000, 15000, 25000, 40000, 100000]), k = f < 20 ? 0 : f <= 20000 ? 1 : 2, T = ['Un infrason', 'Un son audible', 'Un ultrason']; return ch(`Un signal sonore a une fréquence de ${n(f)} Hz. Qu’est-ce que c’est pour une oreille humaine ?`, 'Entre 20 et 20 000 Hz : audible', T[k], T.filter((_, i) => i !== k).map((t) => [t, k === 0 ? `${n(f)} < 20` : k === 1 ? `20 < ${n(f)} < 20 000` : `${n(f)} > 20 000`]), [[k === 0 ? `${n(f)} < 20` : k === 1 ? `20 < ${n(f)} < 20 000` : `${n(f)} > 20 000`, 'en Hz'], T[k]]); });
    q(1, 'aigu', (R) => { const a = R.int(1, 9) * 100, b = R.int(10, 90) * 100, k = R.int(0, 1); return ch(`On joue un son de ${n(a)} Hz puis un son de ${n(b)} Hz. Lequel est le plus ${k ? 'aigu' : 'grave'} ?`, k ? 'La plus grande fréquence' : 'La plus petite fréquence', `Celui de ${n(k ? b : a)} Hz`, [[`Celui de ${n(k ? a : b)} Hz`, `${n(a)} < ${n(b)}`], ['On ne peut pas savoir', 'La fréquence donne la hauteur du son.']], [[`${n(a)} < ${n(b)}`, 'fréquences'], `Celui de ${n(k ? b : a)} Hz`]); });
    q(2, 'duree', (R) => { const k = R.int(1, 5), L = 80 + 3 * k, t = 40 * 60 / 2 ** k; return num(`À 80 dB, on peut écouter 40 h par semaine sans risque. À chaque hausse de 3 dB, cette durée est divisée par 2. Combien de minutes par semaine à ${L} dB ?`, `${L} − 80 = ${3 * k} dB`, t, [[2400 / k, k === 1 ? 'On divise par 2 à chaque fois.' : `On divise par 2, ${k} fois de suite.`], [t / 60, 'C’est en heures.']].filter((e) => e[0] !== t), [[`${3 * k} ÷ 3 = ${k}`, `division${k > 1 ? 's' : ''} par 2`], ['40 × 60 = 2 400 min', 'à 80 dB'], [`2 400 ÷ ${2 ** k} = ${n(t)}`, `${Array(k).fill('2').join(' × ')}${k > 1 ? ` = ${2 ** k}` : ''}`], `${n(t)} min`], 'min'); });
    q(2, 'niveau', (R) => cat(R, (t) => `${t} Y a-t-il un danger pour l’oreille ?`, ['Aucun', 'Oui, si cela dure', 'Oui, tout de suite'], obj(`Une conversation, 60 dB. | 0 | 60 < 80.
Une bibliothèque, 40 dB. | 0 | 40 < 80.
Un casque très fort, 95 dB. | 1 | Au-dessus de 80 dB, la durée compte.
Un concert, 102 dB. | 1 | Au-dessus de 80 dB, la durée compte.
Une moto, 90 dB. | 1 | Au-dessus de 80 dB, la durée compte.
Un pétard à côté de l’oreille, 140 dB. | 2 | Au-dessus de 120 dB, même un instant est dangereux.
Un réacteur d’avion tout près, 130 dB. | 2 | Au-dessus de 120 dB, même un instant est dangereux.`), '80 dB, puis 120 dB'));
    q(3, 'protect', (R) => qcm(R, `Pourquoi ne faut-il jamais viser un œil avec un laser ? | Toute la lumière arrive au même endroit | Le laser est trop chaud pour la peau > Le danger est pour la rétine. | Sa lumière est invisible > Un laser de classe se voit très bien. | La rétine peut être brûlée.
Après un concert, tes oreilles sifflent. Que faut-il en penser ? | L’oreille a été agressée | C’est normal, l’oreille se renforce > Elle ne se renforce pas. | C’est l’écho du concert > Le son a disparu. | Si cela continue, il faut consulter vite.
Pourquoi des lunettes de soleil sans filtre UV sont-elles dangereuses ? | La pupille s’ouvre et laisse entrer plus d’UV | Elles chauffent les yeux > Ce n’est pas le problème. | Elles fabriquent des UV > Elles ne font que les laisser passer. | Verre sombre ne veut pas dire filtre UV.
Un chien réagit à un sifflet que tu n’entends pas. Pourquoi ? | Il entend des ultrasons | Il voit le mouvement > Le sifflet marche aussi hors de sa vue. | Le son est trop faible pour toi > Il est trop aigu, pas trop faible. | Son oreille va jusqu’à environ 45 000 Hz.`, 'Où va l’énergie du signal ?'));
    q(3, 'vf', (R) => vfl(R, `F | Une perte d’audition guérit toujours. | Les cellules de l’oreille ne repoussent pas.
V | S’éloigner de l’enceinte réduit le risque. | Le niveau sonore diminue avec la distance.
F | Un son de 40 000 Hz fait plus mal qu’un son de 100 Hz. | On ne l’entend pas. C’est le niveau en dB qui compte.
V | On peut porter des bouchons d’oreille et entendre la musique. | Ils baissent seulement le niveau.`, 'dB : danger. Hz : hauteur.'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
