// Physique-chimie, 6e : Signaux et information
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, n, tab, ch, num, maj, cat, quel, qcm, chaine } = K;
  const NA = ['Sonore', 'Lumineux', 'Électrique', 'Radio'], LN = obj(`la sirène des pompiers | 0 | On l’entend.
la sonnerie du collège | 0 | On l’entend.
la voix | 0 | On l’entend.
un feu tricolore | 1 | On le voit.
le phare d’une côte | 1 | On le voit.
le clignotant d’une voiture | 1 | On le voit.
ce qui circule dans le fil d’un casque | 2 | Il circule dans un fil métallique.
ce qui circule dans un câble de réseau en cuivre | 2 | Il circule dans un fil métallique.
le Wi-Fi | 3 | Il passe dans l’air, sans fil et sans bruit.
le signal d’un téléphone portable | 3 | Il passe dans l’air, sans fil et sans bruit.`);
  const ER = [['la sonnette', 'ton oreille', 'sonne à la porte'], ['la télécommande', 'la télévision', 'change la chaîne'], ['le phare', 'l’œil du marin', 'signale la côte'], ['le sifflet de l’arbitre', 'l’oreille des joueurs', 'arrête le match']];
  const bina = (k, b) => k.toString(2).padStart(b, '0');
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '6e', id: 'signaux-6e', code: 'sig6', titre: 'Signaux et information', intro: 'Qui envoie, qui reçoit, et comment coder un message.', themes: [
    ['natu', 'La nature d’un signal', 'Sonore, lumineux…', 'on entend, on voit', ['On l’entend : sonore.', 'On le voit : lumineux.', 'Il passe dans un fil : électrique.', 'Sans fil et invisible : radio.'], ['La sonnerie du collège', ['on l’entend', 'sonore'], ['le cours commence', 'information'], 'Signal sonore'], 'Le signal porte l’information, il n’est pas l’information.'],
    ['emet', 'Émetteur et récepteur', 'Qui envoie ? Qui reçoit ?', 'émetteur → récepteur', ['L’émetteur envoie le signal.', 'Le récepteur le reçoit.', 'Le signal passe dans l’air, un fil ou une fibre.'], ['La télécommande', ['elle envoie', 'émetteur'], ['la télévision reçoit', 'récepteur'], 'Télécommande → télévision'], 'Un téléphone est à la fois émetteur et récepteur.'],
    ['conv', 'Changer de nature', 'Micro et haut-parleur', 'son → électricité', ['Microphone : sonore → électrique.', 'Haut-parleur : électrique → sonore.', 'L’information reste la même.'], ['Le micro d’un chanteur', ['il reçoit un son', 'entrée'], ['il fournit un signal électrique', 'sortie'], 'Sonore → électrique'], 'Le message ne change pas, seul le signal change.'],
    ['code', 'Coder', 'Des 0 et des 1', '2 lampes : 4 messages', ['Une lampe : 2 messages possibles.', 'Chaque lampe en plus double le nombre de messages.', 'On lit avec le même code que l’émetteur.'], ['Combien de messages avec 3 lampes ?', ['2 × 2 × 2 = 8', '2 états par lampe'], '8 messages'], 'Avec 3 lampes, ce n’est pas 6 messages.'],
  ] }, (q, S) => {
    S('natu');
    q(1, 'classer', (R) => cat(R, (t) => `${maj(t)} : quelle est la nature du signal ?`, NA, LN, 'L’entend-on ? Le voit-on ?'));
    q(1, 'trouver', (R) => quel(R, NA.slice(0, 2).map((x) => `Quel signal est ${x.toLowerCase()} ?`), LN, 'L’entend-on ? Le voit-on ?'));
    q(2, 'info', (R) => qcm(R, `Un feu passe au rouge. Quelle est l’information ? | Il faut s’arrêter | La lumière rouge > C’est le signal. | Le feu tricolore > C’est l’émetteur. | L’information est le message.
Le téléphone vibre en cours. Quelle est l’information ? | Un message est arrivé | La vibration > C’est le signal. | Le téléphone > C’est l’émetteur. | L’information est le message.
Le voyant d’essence s’allume. Quelle est l’information ? | Le réservoir est presque vide | La lumière orange > C’est le signal. | Le tableau de bord > C’est l’émetteur. | L’information est le message.`, 'Que veut dire ce signal ?'));
    q(2, 'double', (R) => qcm(R, `Pourquoi une ambulance a-t-elle une sirène et un gyrophare ? | Pour être remarquée même dans le bruit ou la nuit | Pour faire plus joli > C’est une question de sécurité. | Parce que l’un des deux est en panne > Les deux fonctionnent ensemble. | Deux signaux : le message passe mieux.
Une alarme incendie sonne et clignote. À qui le signal lumineux est-il le plus utile ? | À une personne sourde | À une personne aveugle > Elle entend la sonnerie. | À personne > Certains n’entendent pas l’alarme. | Elle ne peut pas entendre la sonnerie.
Il y a beaucoup de brouillard en mer. Quel signal est le plus utile ? | Une corne de brume | Un phare > La lumière traverse mal le brouillard. | Un drapeau > On ne le voit pas. | Le son passe dans le brouillard.`, 'Et si on ne voit pas ? Et si on n’entend pas ?'));
    q(3, 'orage', (R) => { const k = R.int(2, 9); return num(`Le son parcourt environ 340 m en 1 s. On entend le tonnerre ${k} s après l’éclair. À quelle distance est l’orage, en mètres ?`, 'On voit l’éclair presque tout de suite.', 340 * k, [[340, 'C’est pour 1 s.'], [340 + k, 'On multiplie.']], [[`${k} × 340 = ${n(340 * k)}`, '340 m par seconde'], `${n(340 * k)} m`], 'm'); });
    q(3, 'vf', (R) => vfl(R, `V | Un signal transmet une information. | C’est son rôle.
F | Un signal radio se voit à l’œil nu. | Il est invisible.
V | Une même information peut passer par deux signaux différents. | Une alarme sonne et clignote.
F | Le signal et l’information sont la même chose. | Le signal porte l’information.`, 'Cherche un exemple de la vie courante.'));
    S('emet');
    q(1, 'qui', (R) => { const [e, r, t] = R.un(ER), k = R.int(0, 1); return { ...ch(`${maj(e)} ${t}. Quel est ${k ? 'le récepteur' : 'l’émetteur'} ?`, 'L’émetteur envoie. Le récepteur reçoit.', maj(k ? r : e), [[maj(k ? e : r), k ? 'C’est l’émetteur : il envoie.' : 'C’est le récepteur : il reçoit.'], ['L’air', 'Le signal passe dedans.']], [k ? 'Le récepteur reçoit le signal.' : 'L’émetteur envoie le signal.', maj(k ? r : e)]), cle: e + k }; });
    q(1, 'role', (R) => cat(R, (t) => `${maj(t)} : émetteur ou récepteur ?`, ['Émetteur', 'Récepteur'], obj(`l’oreille | 1 | Elle reçoit les sons.
l’œil | 1 | Il reçoit la lumière.
un microphone | 1 | Il reçoit les sons.
un poste de radio | 1 | Il reçoit les signaux radio.
un haut-parleur | 0 | Il envoie des sons.
un phare | 0 | Il envoie de la lumière.
une sirène | 0 | Elle envoie des sons.`), 'Envoie ou reçoit ?'));
    q(2, 'milieu', (R) => qcm(R, `Deux astronautes flottent dans l’espace, sans radio. Peuvent-ils s’entendre en criant ? | Non, le son a besoin d’air | Oui, l’espace est silencieux > Il n’y a pas d’air pour transporter le son. | Oui, mais moins fort > Sans air, aucun son ne passe. | Le son ne traverse pas le vide.
Par où passe la plus grande partie d’Internet entre l’Europe et l’Amérique ? | Par des câbles au fond de l’océan | Par des satellites > Ils en transportent une petite partie. | Par des lignes de téléphone aériennes > Il n’y en a pas au-dessus de l’océan. | Ces câbles contiennent des fibres optiques.
Quel signal circule dans une fibre optique ? | Un signal lumineux | Un signal sonore > Le son ne passe pas dans la fibre. | Un signal électrique > Elle est en verre, qui est isolant. | La lumière avance dans la fibre.
La télécommande ne marche plus si un livre est devant. Pourquoi ? | Le livre arrête la lumière infrarouge | Le livre absorbe les piles > Les piles ne changent pas. | Le livre fait du bruit > Le signal n’est pas sonore. | Son signal est une lumière invisible.`, 'Dans quoi le signal se déplace-t-il ?'));
    q(2, 'vitesse', (R) => { const d = R.int(2, 9); return num(`Un signal lumineux traverse un câble sous-marin de ${n(d * 1000)} km. Il parcourt 200 000 km en 1 s. En combien de millisecondes arrive-t-il ? (1 s = 1 000 ms)`, 'En 1 ms, il parcourt 200 km.', d * 5, [[d * 1000 / 200000, 'C’est en secondes.'], [d * 50, '200 000 ÷ 1 000 = 200 km par milliseconde.']], [['200 000 ÷ 1 000 = 200', 'kilomètres en 1 ms'], [`${n(d * 1000)} ÷ 200 = ${d * 5}`, 'distance ÷ 200'], `${d * 5} ms`], 'ms'); });
    q(3, 'chaine', (R) => qcm(R, `Léa appelle Tom avec son téléphone. Dans quel ordre le message passe-t-il ? | Voix, micro, antenne, haut-parleur, oreille | Voix, haut-parleur, antenne, micro, oreille > Le micro est du côté de celui qui parle. | Micro, voix, oreille, antenne > La voix est au départ. | Le micro reçoit la voix, le haut-parleur la restitue.
Pourquoi dit-on qu’un téléphone est émetteur et récepteur ? | Il envoie et il reçoit des signaux | Il a deux batteries > Ce n’est pas la raison. | Il sonne et il vibre > Ce sont deux façons de prévenir. | On parle et on écoute.
Une montre connectée affiche un message envoyé par un ami. Qui est l’émetteur au départ ? | Le téléphone de l’ami | La montre > Elle reçoit le message. | Ton œil > Il reçoit la lumière de l’écran. | On remonte au début de la chaîne.`, 'Commence par celui qui parle.'));
    q(3, 'vf', (R) => vfl(R, `V | L’œil est un récepteur de lumière. | Il la reçoit.
F | Un récepteur envoie le signal. | C’est l’émetteur.
F | Le son peut voyager dans le vide. | Il lui faut de la matière.
V | La lumière peut voyager dans le vide. | Celle du Soleil nous arrive.`, 'Envoie ou reçoit ?'));
    S('conv');
    q(1, 'objet', (R) => { const D = [['un microphone', 'sonore', 'électrique'], ['un haut-parleur', 'électrique', 'sonore'], ['une lampe', 'électrique', 'lumineux']], [o, a, b] = R.un(D); return ch(`Quelle conversion fait ${o} ?`, 'Que reçoit-il ? Que fournit-il ?', `${maj(a)} → ${b}`, [[`${maj(b)} → ${a}`, 'C’est le sens inverse.'], [a === 'électrique' && b === 'lumineux' ? 'Sonore → lumineux' : 'Lumineux → sonore', `Il reçoit un signal ${a}.`]], [[`entrée : ${a}`, 'ce qu’il reçoit'], [`sortie : ${b}`, 'ce qu’il fournit'], `${maj(a)} → ${b}`]); });
    q(1, 'quel', (R) => qcm(R, `Quel objet transforme un son en signal électrique ? | Un microphone | Un haut-parleur > Il fait l’inverse. | Une lampe > Elle fournit de la lumière. | Il reçoit la voix.
Quel objet transforme un signal électrique en son ? | Un haut-parleur | Un microphone > Il fait l’inverse. | Un écran > Il fournit de la lumière. | Il fait vibrer l’air.
Quel objet transforme un signal électrique en lumière ? | Un écran | Un microphone > Il reçoit du son. | Un haut-parleur > Il fournit du son. | On voit son image.`, 'Entrée, puis sortie.'));
    q(2, 'concert', (R) => { const L = [['Chanteur', 'sonore', 'Micro', 'électrique', 'Ampli'], ['Ampli', 'électrique', 'Haut-parleur', 'sonore', 'Public']], k = R.int(0, 1), X = [...L[k]], r = X[k ? 3 : 3]; X[3] = '?'; return { ...ch(`<p>Quel signal faut-il écrire à la place du « ? » ?</p>${chaine(X)}`, `Que fournit ${k ? 'le haut-parleur' : 'le micro'} ?`, maj(r), [[maj(X[1]), 'C’est le signal reçu.'], ['Lumineux', 'Il n’y a pas de lumière.']], [k ? 'Le haut-parleur fournit un son.' : 'Le micro fournit un signal électrique.', maj(r)]), cle: 'z' + k }; });
    q(2, 'meme', (R) => qcm(R, `Un message passe du son à l’électricité, puis à la lumière. Qu’est-ce qui reste identique ? | L’information | La nature du signal > Elle a changé deux fois. | Le trajet > Il peut changer aussi. | Le message est le même à l’arrivée.
On enregistre une chanson sur un téléphone. Sous quelle forme est-elle gardée ? | Des nombres codés | Des sons dans la mémoire > Une mémoire ne contient pas de son. | De la lumière > L’écran n’est pas la mémoire. | Le son est converti, puis codé.`, 'Le message, ou le signal ?'));
    q(3, 'chaine', (R) => qcm(R, `Dans un interphone avec caméra, quelles conversions ont lieu à l’entrée de l’immeuble ? | Son et lumière en signaux électriques | Électricité en son seulement > C’est du côté de l’appartement. | Lumière en son > Chaque signal devient électrique. | Le micro reçoit la voix, la caméra reçoit l’image.
Un détecteur de fumée sent la fumée, puis sonne. Quel est l’ordre ? | Capteur, signal électrique, son | Son, capteur, signal électrique > La sonnerie vient à la fin. | Signal électrique, capteur, son > Le capteur réagit d’abord. | Le capteur réagit, le circuit commande la sonnerie.`, 'Entrée, circuit, sortie.'));
    q(3, 'vf', (R) => vfl(R, `V | Le microphone et le haut-parleur font des conversions inverses. | Son → électricité, électricité → son.
F | Quand le signal change de nature, le message change. | L’information reste la même.
F | Un haut-parleur fournit un signal électrique. | Il fournit un son.
V | Une caméra convertit de la lumière en signal électrique. | Comme un œil électronique.`, 'Entrée, puis sortie.'));
    S('code');
    q(1, 'nombre', (R) => { const k = R.int(1, 3); return num(`On utilise ${k} lampe${k > 1 ? 's' : ''}. Chaque lampe est allumée ou éteinte. Combien de messages différents peut-on coder ?`, 'Chaque lampe a 2 états.', 2 ** k, [[2 * k, 'On multiplie les possibilités, on ne les ajoute pas.'], [k, 'Une lampe éteinte compte aussi comme un état.']], [[Array(k).fill(2).join(' × ') + (k > 1 ? ` = ${2 ** k}` : ''), '2 états par lampe'], `${2 ** k} messages`], 'messages'); });
    q(1, 'lire', (R) => { const M0 = R.melange(['Oui', 'Non', 'Peut-être', 'Aide']), k = R.int(0, 3); return { ...ch(`<p>Voici un code :</p>${tab([['Code', 'Message'], ...M0.map((m, i) => [bina(i, 2), m])])}<p>On reçoit ${bina(k, 2)}. Quel est le message ?</p>`, 'Cherche la ligne du tableau.', M0[k], M0.map((m, i) => [m, `C’est le code ${bina(i, 2)}.`]).filter((x) => x[0] !== M0[k]), [[bina(k, 2), 'ligne du tableau'], M0[k]]), cle: 'c' + k + M0[0] }; });
    q(2, 'lampes', (R) => { const k = R.int(1, 6), L = bina(k, 3).split(''), o = L.map((x) => `<circle cx="0" cy="0" r="15" style="fill:${x === '1' ? '#FFD43B' : '#fff'};stroke:#111;stroke-width:2"/>`); const f = `<div class="fig"><svg viewBox="0 0 140 44" style="max-width:190px" role="img" aria-label="Trois lampes">${o.map((t, i) => `<g transform="translate(${24 + i * 46} 22)">${t}</g>`).join('')}</svg></div>`, W = [bina(7 - k, 3), bina(k, 3).split('').reverse().join(''), bina(k ^ 1, 3), bina(k ^ 2, 3)].filter((x, i, A) => x !== bina(k, 3) && A.indexOf(x) === i).slice(0, 3); return { ...ch(`<p>Lampe allumée (jaune) : 1. Lampe éteinte : 0. Quel est le code, de gauche à droite ?</p>${f}`, 'Écris un chiffre par lampe.', bina(k, 3), W.map((w) => [w, 'Relis les lampes une par une, de gauche à droite.']), [[L.map((x) => (x === '1' ? 'allumée' : 'éteinte')).join(', '), 'de gauche à droite'], bina(k, 3)]), cle: 'L' + k }; });
    q(2, 'morse', (R) => { const D = { S: '· · ·', O: '– – –', E: '·', T: '–', A: '· –', N: '– ·' }, w = R.un(['SOS', 'TES', 'ANE', 'NET', 'SEN', 'TAS', 'SON', 'TON']), f = (x) => x.split('').map((l) => D[l]).join(' / '), o = R.melange(['SOS', 'TES', 'ANE', 'NET', 'SEN', 'TAS', 'SON', 'TON'].filter((x) => x !== w)).slice(0, 2); return { ...ch(`<p>Un extrait du code morse :</p>${tab([['Lettre', 'Code'], ...Object.entries(D)])}<p>Quel mot est codé ? ${f(w)}</p>`, 'Décode lettre par lettre.', w, o.map((x) => [x, 'Compare lettre par lettre avec le tableau.']), [...w.split('').map((l) => [D[l], l]), w]), cle: w }; });
    q(3, 'combien', (R) => { const [b, m] = R.un([[2, 3], [3, 5], [3, 7], [3, 6], [4, 10], [4, 12], [5, 26]]); return num(`On veut coder ${m} messages différents avec des lampes allumées ou éteintes. Combien de lampes faut-il au minimum ?`, '1 lampe : 2 messages. 2 lampes : 4. Puis on double.', b, [[m, 'Avec autant de lampes, on aurait beaucoup trop de messages.'], [b - 1, `Avec ${b - 1} lampe${b > 2 ? 's' : ''}, on n’a que ${2 ** (b - 1)} messages.`]], [[`${b - 1} lampe${b > 2 ? 's' : ''} : ${2 ** (b - 1)} messages`, 'pas assez'], [`${b} lampes : ${2 ** b} messages`, 'assez'], `${b} lampes`], 'lampes'); });
    q(3, 'vf', (R) => vfl(R, `V | L’émetteur et le récepteur doivent connaître le même code. | Sinon, le message est incompris.
V | Un ordinateur code tout avec des 0 et des 1. | C’est le code binaire.
F | Avec 3 lampes, on code 6 messages. | 2 × 2 × 2 = 8 messages.
F | Éteindre la lampe ne transmet aucune information. | « Éteinte » veut dire 0.`, 'Deux états par lampe.'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
