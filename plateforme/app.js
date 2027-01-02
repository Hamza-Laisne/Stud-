// Plateforme Stud+ : accueil, chapitre, entraînement, contrôle blanc, erreurs à refaire
{
const { M, ins, lire, egal, proche, hasard } = Maths, ecrire = Kit.n, $ = (s) => document.querySelector(s), vue = $('#vue'), droite = $('#droite');
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const MAT = { maths: 'Maths', 'physique-chimie': 'Physique-chimie' }, TACTILE = matchMedia('(pointer:coarse)').matches, LONG = 8, DIX = 10, VERSION = 3;
const CLE = 'studplus-entrainement-1';
// P : ce que l'appareil retient. n = derniers résultats par série, e = modèles à refaire, c = notes des contrôles, s = séance en cours
// m = séries mélangées : { « chapitre/niveau-numéro » : { b: meilleur score, t: nombre de fois } }, dif = niveau affiché, on = onglet du chapitre
let P = { n: {}, e: [], c: [], vu: {}, k: 0, m: {}, dif: 1, on: 'themes', s: null, mat: 'maths', niv: '2de' };
try { P = { ...P, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch {}
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(P)); } catch {} };
const nbs = (c) => c.nb || 20;
let S = null, tic = 0, dernier = null, efface = false;

// un chapitre n'est chargé que lorsqu'on l'ouvre ; l'accueil se contente de SOMMAIRE
window.CHAPITRES = window.CHAPITRES || [];
const chap = (id) => CHAPITRES.find((c) => c.id === id);
const charger = (id, fin) => { const f = (SOMMAIRE.find((c) => c.id === id) || {}).f; if (!f || chap(id)) return fin(true); const e = document.createElement('script'); e.src = `chapitres/${f}.js`; e.onload = () => fin(true); e.onerror = () => { e.remove(); fin(false); }; document.head.append(e); };
const tire = ({ id, g }) => { const c = CHAPITRES.find((x) => x.questions.some((q) => q.id === id)), t = c.questions.find((q) => q.id === id), Q = t.f(hasard(g)); if (Q.choix) Q.ordre = Q.ordre || hasard(g + 1).melange(Q.choix.map((_, i) => i)); Q.q = ins(Q.q); Q.exp = Q.exp.map((x) => (Array.isArray(x) ? x.map(ins) : ins(x))); if (Q.choix) Q.choix = Q.choix.map((x) => x.map(ins)); if (Q.err) Q.err = Q.err.map(([v, m]) => [v, ins(m)]); return { ...Q, s: t.s, niv: t.niv, aide: Q.i ?? c.indices?.[id], id, serie: c.series.find((s) => s.id === t.s) }; };
// une séance gardée n'est reprise que si toutes ses questions existent encore
const valide = (s) => !!s && s.version === VERSION && !!chap(s.ch) && s.L.every((l) => chap(s.ch).questions.some((q) => q.id === l.id));
const graine = () => Math.floor(Math.random() * 2147483000) + 1;
const cle = (c, s) => c + '/' + s;
const bons = (c, s) => (P.n[cle(c, s)] || []).reduce((a, b) => a + b, 0);
const jauge = (p, l) => `<div class="jauge" role="img" aria-label="${l}"><i style="width:${Math.round(p * 100)}%"></i></div>`;
const pluriel = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`;
const pied = () => `<footer><div class="w"><a href="https://studplus.fr">Cours à domicile : studplus.fr</a>${efface ? `<span>Tout effacer ? <button class="lien" data-a="effacer">Oui</button> <button class="lien" data-a="garder">Non</button></span>` : `<button class="lien" data-a="demander">Effacer ma progression</button>`}</div></footer>`;
// une ligne de calcul trop longue rétrécit un peu au lieu de déborder
const ajuster = () => vue.querySelectorAll('.eq').forEach((e) => { e.style.fontSize = ''; const k = e.clientWidth / e.scrollWidth; if (k < 1) e.style.fontSize = `${Math.max(.62, k * .98) * parseFloat(getComputedStyle(e).fontSize)}px`; });
addEventListener('resize', () => ajuster());
const montrer = (h, haut = true, enseance = false) => { clearInterval(tic); document.body.classList.toggle('enseance', enseance); vue.innerHTML = h; ajuster(); if (haut) { scrollTo(0, 0); vue.focus({ preventScroll: true }); } };

/* ---------- Séries mélangées ---------- */
// nbs(c) séries par niveau, DIX questions prises dans tout le chapitre. Elles sont toujours les mêmes, et une question ne revient que si tout le stock du niveau est épuisé, jamais dans la même série
const NIV = ['Facile', 'Moyen', 'Difficile'], plans = {};
const plan = (c, d) => plans[c.id + d] || (plans[c.id + d] = faire(c, d));
const faire = (c, d) => {
  const R = hasard(7000 + d), vues = new Set(), fam = c.series.map((s) => s.id), tas = {}, i = {}; let g = d * 100000;
  for (const f of fam) { tas[f] = R.melange(c.questions.filter((q) => q.s === f && q.niv === d && !/cours/.test(q.id))); i[f] = 0; }
  const prend = (f, pris) => { for (let k = 0; k < tas[f].length; k++) { const q = tas[f][i[f]++ % tas[f].length]; if (pris.has(q.id)) continue; for (let e = 0; e < 25; e++) { const x = q.f(hasard(++g)), t = x.cle || x.q; if (!vues.has(t)) { vues.add(t); pris.add(q.id); return { id: q.id, g, f, t }; } } } return null; };
  return Array.from({ length: nbs(c) }, () => { const pris = new Set(), L = c.melange.map((f) => prend(f, pris)).filter(Boolean); for (let k = 0; L.length < DIX && k < 40; k++) { const x = prend(fam[k % fam.length], k < 20 ? pris : new Set()); if (x) L.push(x); }
    for (let k = 0; L.length < DIX && k < 200; k++) { const f = fam[k % fam.length], q = tas[f].length && tas[f][i[f]++ % tas[f].length], x = q && q.f(hasard(++g)), t = x && (x.cle || x.q); if (x && !L.some((y) => y.t === t)) L.push({ id: q.id, g, f, t }); }
    let O = L; for (let k = 0; k < 200; k++) { O = R.melange(L); if (O.every((x, j) => !j || x.f !== O[j - 1].f)) break; } return O.map(({ id, g }) => ({ id, g })); });
};
const fait = (c, d, k) => P.m[`${c.id}/${d}-${k}`];
const faites = (c, d) => Array.from({ length: nbs(c) }, (_, k) => fait(c, d, k + 1)).filter(Boolean).length;
const total = (c) => [1, 2, 3].reduce((a, d) => a + faites(c, d), 0);
// la prochaine série jamais faite, en partant du niveau affiché
const prochaine = (c, d = P.dif, k0 = 0) => { for (let k = k0 + 1; k0 && k <= nbs(c); k++) if (!fait(c, d, k)) return `${d}-${k}`; for (const e of [d, 1, 2, 3]) for (let k = 1; k <= nbs(c); k++) if (!fait(c, e, k)) return `${e}-${k}`; return ''; };
const nomSerie = (v) => { const [d, k] = v.split('-'); return `Série ${k}, ${NIV[d - 1].toLowerCase()}`; };

/* ---------- Accueil ---------- */
const reprise = () => { const s = P.s; if (!valide(s)) return ''; const f = s.R.filter(Boolean).length; return `<div class="reprise"><span>${s.mode === 'controle' ? 'Contrôle blanc en cours' : s.mode === 'mix' ? nomSerie(s.serie) : 'Série en cours'} : ${f} sur ${s.L.length}</span><button class="bt" data-a="reprendre">Reprendre</button></div>`; };
// la question à essayer sur la page d'accueil
const DEMO = { eq: M('x<sup>2</sup> = 7x'), choix: [['x = 7', 0, 'En divisant par x, on perd une solution : 0 marche aussi.'], ['x = 0 ou x = 7', 1, 'Bien vu. On factorise : x(x − 7) = 0.'], ['x = −7 ou x = 7', 0, 'Ça, ce sont les solutions de x² = 49.']] };
const demo = (v) => `<div class="carte demo"><p class="note">Essaie : résous l’équation</p><div class="eq">${DEMO.eq}</div><div class="choix">${DEMO.choix.map(([t, ok], i) => `<button data-a="demo" data-v="${i}" class="${v == null ? '' : ok ? 'ok' : i === v ? 'ko' : ''}"${v == null ? '' : ' disabled'}><b>${'ABC'[i]}</b><span>${M(t)}</span></button>`).join('')}</div><p class="dit" aria-live="polite">${v == null ? '' : DEMO.choix[v][2]}</p></div>`;
const accueil = (haut) => {
  droite.textContent = ''; document.title = 'Stud+ Entraînement';
  const L = CATALOGUE[P.mat][P.niv] || [], prets = SOMMAIRE.filter((c) => c.matiere === P.mat && c.niveau === P.niv).sort((a, b) => L.indexOf(a.titre) - L.indexOf(b.titre)), bientot = L.filter((t) => !prets.some((c) => c.titre === t));
  montrer(`<div class="hero"><div class="w grille"><div><h1>Entraîne-toi en maths et en physique</h1><p>Des QCM et des réponses à trou, corrigés étape par étape. Les nombres changent à chaque fois.</p>
<div class="seg" role="group" aria-label="Matière">${Object.entries(MAT).map(([k, v]) => `<button data-a="mat" data-v="${k}" aria-pressed="${k === P.mat}">${v}</button>`).join('')}</div>
<div class="seg" role="group" aria-label="Niveau">${Object.keys(CATALOGUE[P.mat]).map((k) => `<button data-a="niv" data-v="${k}" aria-pressed="${k === P.niv}">${k}</button>`).join('')}</div></div><div id="demo">${demo()}</div></div></div>
<div class="w sec">${reprise()}<h2>${MAT[P.mat]}, ${P.niv}</h2>
${prets.length ? `<div class="chaps">${prets.map((c, k) => { const t = total(c), N = 3 * nbs(c); return `<a class="chapi" href="#${c.id}"><b>${k + 1}</b><span><strong>${c.titre}</strong><small>${c.intro}</small>${t ? `<span class="avance">${jauge(t / N, `${t} séries faites sur ${N}`)}<span>${t} sur ${N}</span></span>` : ''}</span></a>`; }).join('')}</div>` : `<p style="margin-top:12px">Aucun chapitre n’est encore ouvert ici. <button class="lien" style="color:inherit" data-a="premier">Voir les maths de 2de</button></p>`}
${bientot.length ? `<details class="mat"${innerWidth >= 640 ? ' open' : ''}><summary>${pluriel(bientot.length, 'chapitre')} en préparation</summary><ol>${bientot.map((t) => `<li>${t}</li>`).join('')}</ol></details>` : ''}</div>${pied()}`, haut);
};

/* ---------- Chapitre ---------- */
const erreurs = (c) => P.e.filter((id) => c.questions.some((q) => q.id === id));
const etat = (c, s) => { const r = P.n[cle(c.id, s.id)] || [], b = bons(c.id, s.id); return { b, f: r.length, mot: !r.length ? 'À commencer' : r.length === LONG && b >= LONG - 1 ? 'Maîtrisé' : `${b} juste${b > 1 ? 's' : ''} sur ${r.length}` }; };
// le premier thème jamais commencé
const aApprendre = (c) => c.series.find((s) => !(P.n[cle(c.id, s.id)] || []).length);
const ONGLETS = { themes: 'Apprendre', series: 'S’entraîner', controle: 'Se tester' };
const dansOnglet = {
  series: (c) => { const e = erreurs(c), d = P.dif, suite = prochaine(c); return `<h2>Tout le chapitre, mélangé</h2><p class="sous">10 questions par série. À toi de reconnaître la méthode.</p>
<div class="niveaux" role="group" aria-label="Difficulté">${NIV.map((t, k) => `<button data-a="dif" data-v="${k + 1}" aria-pressed="${k + 1 === d}"><strong>${t}</strong><span>${faites(c, k + 1)} sur ${nbs(c)}</span></button>`).join('')}</div>
<div class="tuiles">${Array.from({ length: nbs(c) }, (_, k) => { const v = `${d}-${k + 1}`, x = fait(c, d, k + 1); return `<button data-a="mix" data-v="${v}" class="${x ? (x.b >= 9 ? 'top' : 'fait') : v === suite ? 'suite' : ''}" aria-label="Série ${k + 1}, ${x ? `meilleur score ${x.b} sur ${DIX}` : 'à faire'}"><strong>${k + 1}</strong>${x ? `<span>${x.b}/${DIX}</span>` : ''}</button>`; }).join('')}</div>
${e.length ? `<div class="reprise bas"><span>${pluriel(e.length, 'question')} à refaire, avec d’autres nombres</span><button class="bt b" data-a="erreurs">Refaire mes erreurs</button></div>` : ''}`; },
  themes: (c) => `<h2>Un thème à la fois</h2><p class="sous">Lis la méthode, puis fais 8 questions, de la plus simple à la plus difficile.</p><div class="themes">${c.series.map((s, k) => { const x = etat(c, s); return `<section class="theme"><b class="num${x.f ? ' vu' : ''}">${k + 1}</b><div><h3>${s.titre}</h3><p class="but">${s.but}</p><div class="avance">${jauge(x.b / LONG, `${x.b} sur ${LONG}`)}<span>${x.mot}</span></div><details class="voir"><summary>La méthode</summary><div class="dans">${methode(s)}</div></details><button class="bt ${s.id === aApprendre(c)?.id ? 'j' : 'b'}" data-a="serie" data-v="${s.id}">${x.f ? 'Refaire 8 questions' : 'Faire les 8 questions'}</button></div></section>`; }).join('')}</div>`,
  controle: (c) => { const notes = P.c.filter((x) => x.ch === c.id).slice(-6); return `<div class="blanc"><div><h2>Contrôle blanc</h2><p class="sous">Comme en classe : sans indice, et la correction arrive à la fin.</p><ul class="faits"><li><strong>10</strong> questions</li><li><strong>${c.controle.minutes}</strong> minutes</li><li><strong>20</strong> points</li></ul><button class="bt j" data-a="controle">Lancer le contrôle</button></div>
<div class="notes"><h3>Tes notes</h3>${notes.length ? `<ol>${notes.map((x) => `<li><i style="height:${Math.max(4, x.note * 5)}%"></i><span>${ecrire(x.note)}</span></li>`).join('')}</ol>` : '<p>Elles s’affichent ici après ton premier contrôle.</p>'}</div></div>`; },
};
const chapitre = (c, haut) => {
  droite.textContent = `${MAT[c.matiere]}, ${c.niveau}`; document.title = `${c.titre} · Stud+ Entraînement`;
  if (!dansOnglet[P.on]) P.on = 'themes';
  const suite = prochaine(c), t = total(c), s = valide(P.s) && P.s.ch === c.id ? P.s : null;
  const act = s ? `<button class="bt" data-a="reprendre">Reprendre : ${s.mode === 'mix' ? nomSerie(s.serie).replace('S', 's') : s.mode === 'controle' ? 'contrôle blanc' : 'ma série'}</button><span>${s.R.filter(Boolean).length} sur ${s.L.length}</span>` : !t && aApprendre(c) ? `<button class="bt" data-a="serie" data-v="${aApprendre(c).id}">${c.series.some((x) => etat(c, x).f) ? 'Continuer' : 'Commencer'} : ${aApprendre(c).titre}</button>` : suite ? `<button class="bt" data-a="mix" data-v="${suite}">${t ? 'Continuer' : 'Commencer'} : ${nomSerie(suite).replace('S', 's')}</button>` : '';
  montrer(`<div class="hero bas"><div class="w"><a class="retour" href="#">← Tous les chapitres</a><div class="titre"><div><h1>${c.titre}</h1><p>${c.intro}</p><div class="act">${act}</div></div>
<div class="carte bilan3"><p><strong>${t}</strong> sur ${3 * nbs(c)} séries mélangées</p>${NIV.map((x, k) => `<div><span>${x}</span>${jauge(faites(c, k + 1) / nbs(c), `${x} : ${faites(c, k + 1)} sur ${nbs(c)}`)}</div>`).join('')}</div></div>
<div class="onglets" role="group" aria-label="Parties du chapitre">${Object.entries(ONGLETS).map(([k, v]) => `<button data-a="onglet" data-v="${k}" aria-pressed="${k === P.on}">${v}</button>`).join('')}</div></div></div>
<div class="w sec">${dansOnglet[P.on](c)}</div>${pied()}`, haut);
};
const etapes = (l, cl = '') => `<ol class="etapes ${cl}">${l.map((x) => (Array.isArray(x) ? `<li><span>${x[0]}</span><small>${x[1]}</small></li>` : `<li><span>${x}</span></li>`)).join('')}</ol>`;
const methode = (s) => `<ul class="methode">${s.methode.map((x) => `<li>${x}</li>`).join('')}</ul>${etapes(s.exemple, 'cadre')}<p class="piege"><strong>Le piège :</strong> ${s.piege}</p>`;

/* ---------- Séances ---------- */
// les questions vues il y a le plus longtemps passent en premier ; P.vu garde l'ordre de passage
const fraiches = (R, c, serie, niv, nb) => R.melange(c.questions.filter((q) => q.s === serie && niv.includes(q.niv))).sort((a, b) => (P.vu[a.id] || 0) - (P.vu[b.id] || 0)).slice(0, nb).map((q) => q.id);
// des nombres au hasard pour chaque modèle ; un modèle pris deux fois donne deux questions différentes
const tirer = (c, ids) => { const deja = new Set(), plein = new Set(), tout = (x) => x.q + (x.choix || []).map((y) => y[0]).sort(); return ids.map((id) => { const { f } = c.questions.find((q) => q.id === id); let g, x; for (let k = 0; k < 60; k++) { g = graine(); x = f(hasard(g)); if (k < 40 ? !deja.has(x.cle || x.q) : !plein.has(tout(x))) break; } deja.add(x.cle || x.q); plein.add(tout(x)); return { id, g }; }); };
const choisir = (c, mode, serie) => {
  const R = hasard(graine()), rg = (id) => { const q = c.questions.find((x) => x.id === id); return c.series.findIndex((s) => s.id === q.s) * 10 + q.niv; }; let ids;
  if (mode === 'mix') { const [d, k] = serie.split('-'), L = plan(c, +d)[k - 1]; return fait(c, d, k) ? tirer(c, L.map((l) => l.id)) : L.map(({ id, g }) => ({ id, g })); }
  if (mode === 'serie') { const fort = bons(c.id, serie) >= LONG - 1, d = fort ? [1, 3, 4] : [3, 3, 2]; ids = d.flatMap((k, i) => fraiches(R, c, serie, [i + 1], k)); if (ids.length < LONG) ids.push(...fraiches(R, c, serie, [1, 2, 3], 99).filter((id) => !ids.includes(id)).slice(0, LONG - ids.length)); for (const t = [...ids]; ids.length < LONG;) ids.push(...R.melange(t).slice(0, LONG - ids.length)); ids.sort((a, b) => rg(a) - rg(b)); }
  else if (mode === 'erreurs') ids = R.melange(erreurs(c)).slice(0, 10);
  else { ids = c.series.flatMap((s) => { const k = c.controle[s.id]; return k > 1 ? [...fraiches(R, c, s.id, [1, 2], k - 1), ...fraiches(R, c, s.id, [3], 1)] : fraiches(R, c, s.id, [2, 3], k); }); ids.sort((a, b) => rg(a) - rg(b)); }
  return tirer(c, ids);
};
const lancer = (mode, serie) => { const c = chap(location.hash.slice(1)); S = { version: VERSION, ch: c.id, mode, serie, L: choisir(c, mode, serie), i: 0, R: [] }; if (mode === 'controle') S.fin = Date.now() + c.controle.minutes * 60000; P.s = S; garder(); seance(); };

const lettre = (i) => 'ABCD'[i];
const enonce = (Q, r, juge) => Q.q.replace(/\[\[(\d)\]\]/g, (_, k) => { const c = Q.champs[k], v = r?.rep?.[k] ?? '', cl = juge ? (r.par[k] ? ' ok' : ' ko') : '', d = juge ? ' disabled' : '';
  return c.opts ? `<select class="champ${cl}" id="c${k}" aria-label="Trou ${+k + 1}"${d}><option value="">choisis…</option>${c.opts.map((o, j) => `<option value="${j}"${String(j) === String(v) ? ' selected' : ''}>${o}</option>`).join('')}</select>`
    : `<input class="champ${cl}" id="c${k}" value="${esc(v)}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"${TACTILE ? ' inputmode="none"' : ''} aria-label="Réponse ${+k + 1}"${d}>`; });
const court = (h) => h.replace(/<svg.*?<\/svg>|<b class="sr">.*?<\/b>|<[^>]+>/g, '').length < 24;
const boutons = (Q, r, juge) => `<div class="choix${Q.choix.length === 4 && Q.choix.every((c) => court(c[0])) ? ' deux' : ''}">${Q.ordre.map((j, p) => `<button data-a="choix" data-v="${j}" class="${juge ? (j === 0 ? 'ok' : r.rep === j ? 'ko' : '') : r?.rep === j ? 'pris' : ''}"${juge ? ' disabled' : ''}><b>${lettre(p)}</b><span>${Q.choix[j][0]}</span></button>`).join('')}</div>`;
const clavier = (seul, ctrl) => TACTILE ? `<div class="clavier" aria-label="Clavier de calcul">${[1, 2, 3, '−', 4, 5, 6, '/', 7, 8, 9, ',', '⌫', 0].map((t) => `<button type="button" data-t="${t}"${t === '⌫' ? ' aria-label="Effacer"' : t === '/' ? ' aria-label="Barre de fraction"' : t === '−' ? ' aria-label="Moins"' : ''}>${t}</button>`).join('')}${!seul ? '<button type="button" class="n" data-t="suite">Trou suivant</button>' : ctrl ? '' : '<button type="button" class="n" data-a="valider">Valider</button>'}</div>` : '';

// sans message prévu : on remplace x par la réponse de l'élève et on compare les deux membres
const essai = (Q, [a, b]) => { const x = a / b, f = (v) => (Number.isInteger(v) ? ecrire(v) : 'environ ' + ecrire(+v.toFixed(2))), g = Q.eq[0](x), d = Q.eq[1](x), nom = b === 1 ? ecrire(a) : `${ecrire(a)}/${b}`;
  if (!Number.isFinite(g) || !Number.isFinite(d)) return `${nom} est interdit : le dénominateur serait nul.`;
  return f(g) === f(d) ? '' : `Teste ta réponse : si x vaut ${nom}, le membre de gauche vaut ${f(g)} et celui de droite ${f(d)}.`; };
const indice = (Q) => { if (Q.aide !== undefined) return ins(Q.aide); if (/cours|erreur|tester|lire|parfait|conclure|traduire/.test(Q.id)) return ''; const t = Q.exp.flat().join(' '); if (/[Vv]aleur interdite :/.test(t)) return 'Cherche d’abord la valeur interdite, puis occupe-toi du reste.';
  if (Q.s === 'prob' && typeof Q.exp[0] === 'string') return Q.exp[0]; const x = Q.exp.find(Array.isArray); return x ? x[1][0].toUpperCase() + x[1].slice(1) + '.' : /</.test(Q.exp[0]) ? '' : Q.exp[0]; };
const juger = (Q, rep) => {
  if (Q.choix) return { rep, ok: rep === 0, msg: rep ? Q.choix[rep]?.[1] : '' };
  const L = Q.champs.map((c, k) => (c.opts ? (rep[k] === '' || rep[k] == null ? null : +rep[k]) : lire(rep[k] ?? ''))), C = Q.champs; let par;
  if (Q.ens) { const pris = new Set(); par = L.map((v) => { const j = v ? C.findIndex((c, i) => !pris.has(i) && egal(c.v, v)) : -1; if (j >= 0) pris.add(j); return j >= 0; }); }
  else par = L.map((v, k) => (C[k].opts ? v === C[k].v : !!v && (egal(v, C[k].v) || (Q.tol && Math.abs(v[0] / v[1] - C[k].v[0] / C[k].v[1]) <= Q.tol * Math.abs(C[k].v[0] / C[k].v[1]) + 1e-12))));
  let ok = par.every(Boolean), msg = '';
  if (ok && Q.irr) { const j = L.findIndex(([a, b]) => b > 1 && Maths.pgcd(a, b) > 1); if (j >= 0) { ok = false; par[j] = false; return { rep, ok, par, msg: 'La valeur est juste, mais la fraction se simplifie encore.' }; } }
  if (!ok && !C[0].opts) {
    const faux = L.map((v, k) => (par[k] ? null : v));
    const e = (Q.err || []).find(([v]) => (Q.ens ? faux : faux.slice(0, 1)).some((x) => x && egal(x, v)));
    if (Q.ens && L.length > 1 && L[0] && L[1] && egal(L[0], L[1])) msg = 'Tu as écrit deux fois la même solution. Il y en a une autre.';
    else if (e) msg = e[1];
    else if (Q.pc) { if (faux.some((x, k) => x && Math.abs(x[0] / x[1] - C[k].v[0] / C[k].v[1]) < .03 * Math.abs(C[k].v[0] / C[k].v[1]))) msg = 'Presque. Vérifie ton dernier calcul et ton arrondi.'; }
    else if (faux.some((x, k) => x && (Q.ens ? C : [C[k]]).some((c) => !/^(1|2|5|10|20|25|50|100|1000)$/.test(c.v[1]) && proche(x, c.v)))) msg = 'C’est une valeur arrondie. Donne la valeur exacte, sous forme de fraction.';
    else if (Q.eq && (Q.ens || C.length === 1) && !/^(isol|prob)|interdite/.test(Q.id)) { const v = faux.find(Boolean); if (v) msg = essai(Q, v); }
  }
  return { rep, ok, par, msg };
};
const lireChamps = (Q) => Q.champs.map((_, k) => $('#c' + k).value.trim());
const noter = (Q, ok) => { P.vu[Q.id] = ++P.k; const k = cle(S.ch, Q.s); P.n[k] = [...(P.n[k] || []), ok ? 1 : 0].slice(-LONG); P.e = P.e.filter((x) => x !== Q.id); if (!ok) P.e.push(Q.id); };

const temps = () => { const r = Math.max(0, Math.round((S.fin - Date.now()) / 1000)); return `${Math.floor(r / 60)} min ${String(r % 60).padStart(2, '0')}`; };
const seance = (haut = true) => {
  const c = chap(S.ch), Q = tire(S.L[S.i]), r = S.R[S.i], N = S.L.length, ctrl = S.mode === 'controle', mix = S.mode === 'mix', juge = !ctrl && !!r; dernier = null; droite.textContent = ctrl ? 'Contrôle blanc' : mix ? nomSerie(S.serie) : c.titre;
  const reste = ctrl ? S.L.filter((_, i) => !plein(S.R[i])).length : 0;
  const ind = !juge && !ctrl ? indice(Q) : '', seul = Q.champs?.length === 1;
  montrer(`<div class="w jeu${ctrl || mix ? ' ctrl' : ''}"><div class="barre"><button class="x" data-a="quitter" aria-label="Quitter">×</button>${ctrl ? `<span class="fil">${N - reste} réponse${N - reste > 1 ? 's' : ''} sur ${N}</span><strong id="temps">${temps()}</strong>` : `<div class="points" role="img" aria-label="Question ${S.i + 1} sur ${N}">${S.L.map((_, i) => `<i class="${S.R[i] ? (S.R[i].ok ? 'ok' : 'ko') : i === S.i ? 'ici' : ''}"></i>`).join('')}</div><strong>${S.i + 1} / ${N}</strong>`}</div>
${ctrl ? `<div class="pas">${S.L.map((_, i) => `<button data-a="aller" data-v="${i}" class="${plein(S.R[i]) ? 'fait' : ''}"${i === S.i ? ' aria-current="step"' : ''} aria-label="Question ${i + 1}">${i + 1}</button>`).join('')}</div>` : ''}
<div class="q"><p class="tete"><span>${ctrl || (mix && !juge) ? c.titre : `${c.titre} › ${Q.serie.titre}`}</span><span class="niv n${Q.niv}">${NIV[Q.niv - 1]}</span></p><div class="en">${enonce(Q, r, juge)}</div>${Q.choix ? boutons(Q, r, juge) : ''}${Q.champs?.some((x) => x.v && !x.opts) && !juge ? clavier(seul, ctrl) : ''}<p class="alerte" role="alert" hidden></p>
${juge ? `<div class="retours${r.ok ? '' : r.nsp ? ' ko nsp' : ' ko'}" id="retours"><h3>${r.ok ? 'Bonne réponse !' : r.nsp ? 'Voici comment faire' : 'Pas tout à fait'}</h3>${r.msg ? `<p>${r.msg}</p>` : ''}${etapes(Q.exp)}</div><div class="act colle"><button class="bt j" data-a="suivant">${S.i + 1 < N ? 'Question suivante' : 'Voir mon résultat'}</button>${r.ok || mix ? '' : '<button class="bt b" data-a="pareil">Une autre du même type</button>'}</div>`
    : ctrl ? `<div class="act">${S.i + 1 < N ? '<button class="bt j" data-a="avance">Question suivante</button>' : ''}<button class="bt ${S.i + 1 < N ? 'b' : 'j'}" data-a="rendre">Rendre ma copie</button></div>`
      : `<p class="indice" id="indice" hidden><strong>Indice :</strong> ${ind}</p><div class="act">${Q.champs ? `<button class="bt j" data-a="valider"${TACTILE && seul && !Q.champs[0].opts ? ' hidden' : ''}>Valider</button>` : ''}${ind ? '<button class="lien" data-a="indice">Un indice</button>' : ''}<button class="lien" data-a="saispas">Je ne sais pas</button></div>`}</div>
${ctrl || (mix && !juge) ? '' : `<details class="aide"${(innerWidth >= 1000 && !mix) || (S.mode === 'serie' && !S.i && !juge) ? ' open' : ''}><summary>La méthode</summary><div class="dans">${methode(Q.serie)}</div></details>`}</div>`, haut, true);
  if (juge) { $('#annonce').textContent = r.ok ? 'Bonne réponse' : 'Mauvaise réponse'; if (!haut) $('#retours').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); $('[data-a=suivant]').focus({ preventScroll: true }); }
  else { const f = $('input.champ'); if (f) { dernier = f; f.focus({ preventScroll: true }); } }
  if (ctrl) tic = setInterval(() => { if (Date.now() >= S.fin) return rendre(true); $('#temps').textContent = temps(); }, 1000);
};
const plein = (r) => !!r && (Array.isArray(r.rep) ? r.rep.some((x) => x !== '') : r.rep != null);
const memoriser = () => { const Q = tire(S.L[S.i]); if (Q.champs && $('#c0')) S.R[S.i] = { rep: lireChamps(Q) }; garder(); };
const alerte = (t) => { const a = $('.alerte'); a.textContent = t; a.hidden = false; };
const repondre = (rep, nsp) => { const Q = tire(S.L[S.i]); S.R[S.i] = juger(Q, rep); if (nsp) { S.R[S.i].nsp = true; S.R[S.i].msg = ''; } noter(Q, S.R[S.i].ok); garder(); seance(false); };
const valider = () => { const Q = tire(S.L[S.i]), v = lireChamps(Q), k = v.indexOf(''); if (k >= 0) { alerte(Q.champs.length > 1 ? 'Remplis tous les trous avant de valider.' : 'Écris ta réponse avant de valider.'); $('#c' + k).focus(); return; }
  const m = v.findIndex((x, i) => !Q.champs[i].opts && !lire(x)); if (m >= 0) { alerte(`Je n’ai pas compris « ${v[m]} ». Écris un nombre, comme −3, 0,5 ou 7/2.`); $('#c' + m).focus(); return; } repondre(v); };
let sur = false;
const rendre = (force) => { if (!force) memoriser(); else if ($('#c0')) memoriser(); const vides = S.L.filter((_, i) => !plein(S.R[i])).length;
  if (vides && !force && !sur) { sur = true; alerte(`Il reste ${pluriel(vides, 'question')} sans réponse. Appuie encore une fois pour rendre quand même.`); return; } sur = false;
  S.R = S.L.map((l, i) => { const Q = tire(l), r = juger(Q, S.R[i]?.rep ?? (Q.choix ? null : Q.champs.map(() => ''))); noter(Q, r.ok); return r; });
  S.temps = !!force; const n = S.R.filter((r) => r.ok).length; P.c = [...P.c, { ch: S.ch, d: Date.now(), note: Math.round(20 * n / S.L.length * 2) / 2 }].slice(-30); bilan(); };

/* ---------- Bilan ---------- */
const bilan = () => { const c = chap(S.ch), n = S.R.filter((r) => r?.ok).length, N = S.L.length, ctrl = S.mode === 'controle', mix = S.mode === 'mix', B = S; if (mix && P.s) { const k = `${c.id}/${S.serie}`, x = P.m[k]; P.m[k] = { b: Math.max(n, x?.b || 0), t: (x?.t || 0) + 1 }; } P.s = null; garder(); const apres = mix ? prochaine(c, +S.serie[0], +S.serie.slice(2)) : ''; droite.textContent = c.titre;
  const Qs = S.L.map(tire);
  const faible = ctrl || mix ? c.series.map((s) => { const l = Qs.map((Q, i) => (Q.s === s.id ? +!!S.R[i]?.ok : null)).filter((x) => x !== null); return { s, r: l.length ? l.filter((x) => !x).length : 0 }; }).sort((a, b) => b.r - a.r)[0] : null, cible = faible?.r ? faible.s : null;
  const mot = n === N ? 'Aucune erreur, bravo.' : n >= .7 * N ? 'C’est solide. Reprends les questions ratées.' : n >= .4 * N ? 'Tu avances. Relis la correction, puis refais tes erreurs.' : 'Relis la méthode, puis refais une série.';
  montrer(`<div class="hero"><div class="w grille"><div><h2>${ctrl ? 'Ta note' : mix ? nomSerie(S.serie) : 'Ton score'}</h2><div class="score">${ctrl ? ecrire(P.c.at(-1).note) : n}<small> sur ${ctrl ? 20 : N}</small></div><p>${B.temps ? 'Le temps est écoulé, ta copie a été rendue. ' : ''}${cible ? `À retravailler en premier : <button class="lien fort" data-a="serie" data-v="${cible.id}">${cible.titre}</button>` : mot}</p></div>
${ctrl || mix ? `<div class="carte parserie">${c.series.map((s) => { const l = Qs.map((Q, i) => (Q.s === s.id ? !!S.R[i]?.ok : null)).filter((x) => x !== null); return l.length ? `<p><span>${s.titre}</span><span class="points">${l.map((x) => `<i class="${x ? 'ok' : 'ko'}"></i>`).join('')}</span></p>` : ''; }).join('')}</div>` : ''}</div>
<div class="w act fin">${apres ? `<button class="bt" data-a="mix" data-v="${apres}">Continuer : ${nomSerie(apres).replace('S', 's')}</button>` : ''}${n < N && erreurs(c).length ? `<button class="bt${mix ? ' b' : ''}" data-a="erreurs">Refaire mes erreurs</button>` : ''}<button class="bt b" data-a="encore">${ctrl ? 'Un autre contrôle' : mix ? 'Refaire cette série' : 'Une autre série'}</button><button class="bt b" data-a="chapitre">Retour au chapitre</button></div></div>
<div class="w sec"><h2>La correction</h2><div class="methodes">${Qs.map((Q, i) => { const r = S.R[i] || { ok: false }; return `<details${!r.ok && S.R.findIndex((x) => !x?.ok) === i ? ' open' : ''}><summary><span class="v${r.ok ? '' : ' ko'}">${r.ok ? '✓' : '×'}</span><span class="sr">${r.ok ? 'juste' : 'faux'}</span><span>Question ${i + 1}<small>${Q.serie.titre}</small></span></summary><div class="dans"><div class="en">${Q.q.replace(/\[\[(\d)\]\]/g, (_, k) => { const v = r.rep?.[k], o = Q.champs[k].opts; return `<span class="vide${r.par?.[k] ? ' ok' : ' ko'}">${v == null || v === '' ? '?' : esc(o ? o[v] : v)}</span>`; })}</div>${Q.choix ? `<p>Ta réponse : ${r.rep == null ? 'aucune' : Q.choix[r.rep][0]}</p>` : ''}${r.msg ? `<p class="piege">${r.msg}</p>` : ''}${etapes(Q.exp, 'cadre')}</div></details>`; }).join('')}</div></div>${pied()}`);
};

/* ---------- Actions ---------- */
const route = (haut = true) => { const h = location.hash.slice(1), c = chap(h); S = null; if (c) return chapitre(c, haut); if (!SOMMAIRE.some((x) => x.id === h)) return accueil(haut);
  vue.classList.add('attend'); charger(h, (ok) => { vue.classList.remove('attend'); if (location.hash.slice(1) !== h || S) return; ok ? route(haut) : montrer(`<div class="w sec"><h2>Le chapitre n’a pas pu s’ouvrir</h2><p style="margin:12px 0 20px">Vérifie ta connexion, puis réessaie.</p><button class="bt j" data-a="chapitre">Réessayer</button></div>`, haut); }); };
const A = {
  mat: (v) => { P.mat = v; garder(); accueil(false); }, niv: (v) => { P.niv = v; garder(); accueil(false); }, premier: () => { P.mat = 'maths'; P.niv = '2de'; garder(); accueil(false); },
  serie: (v) => lancer('serie', v), controle: () => lancer('controle'), erreurs: () => lancer('erreurs'), mix: (v) => { P.dif = +v[0]; lancer('mix', v); }, onglet: (v) => { P.on = v; garder(); route(false); $(`[data-a=onglet][data-v="${v}"]`)?.focus({ preventScroll: true }); }, dif: (v) => { P.dif = +v; garder(); route(false); $(`[data-a=dif][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  encore: () => { const c = chap(S.ch); S.mode !== 'erreurs' ? lancer(S.mode, S.serie) : erreurs(c).length ? lancer('erreurs') : A.mix(prochaine(c) || '1-1'); }, chapitre: () => route(),
  reprendre: () => { S = P.s; if (location.hash.slice(1) !== S.ch) { history.replaceState(null, '', '#' + S.ch); } S.mode === 'controle' && Date.now() >= S.fin ? rendre(true) : seance(); },
  quitter: () => { if (S.mode === 'controle') memoriser(); P.s = S.R.some(Boolean) ? S : null; garder(); route(); },
  choix: (v) => { if (S.mode === 'controle') { S.R[S.i] = { rep: +v }; garder(); seance(false); } else repondre(+v); },
  demo: (v) => { $('#demo').innerHTML = demo(+v); }, indice: (_, b) => { $('#indice').hidden = false; b.remove(); },
  valider, saispas: () => { const Q = tire(S.L[S.i]); repondre(Q.choix ? null : Q.champs.map(() => ''), true); },
  suivant: () => { if (S.i + 1 < S.L.length) { S.i++; garder(); seance(); } else bilan(); },
  pareil: () => { S.L.splice(S.i + 1, 0, { id: S.L[S.i].id, g: graine() }); S.i++; garder(); seance(); },
  aller: (v) => { memoriser(); sur = false; S.i = +v; seance(); }, avance: () => { memoriser(); sur = false; S.i++; seance(); }, rendre: () => rendre(false),
  demander: () => { efface = true; route(false); }, garder: () => { efface = false; route(false); }, effacer: () => { P = { ...P, n: {}, e: [], c: [], vu: {}, k: 0, m: {}, s: null }; efface = false; garder(); route(); },
};
document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a]?.(b.dataset.v, b); });
// clavier tactile : écrit dans le dernier trou touché
document.addEventListener('focusin', (e) => { if (e.target.matches('input.champ')) dernier = e.target; });
document.addEventListener('pointerdown', (e) => { if (e.target.closest('.clavier')) e.preventDefault(); });
document.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b || !dernier) return; const t = b.dataset.t, f = dernier; f.focus({ preventScroll: true });
  if (t === 'suite') { const l = [...document.querySelectorAll('.champ')], s = l[(l.indexOf(f) + 1) % l.length]; s.focus({ preventScroll: true }); return; }
  let a = f.selectionStart ?? f.value.length, z = f.selectionEnd ?? a; if (t === '⌫') { if (a === z) a = Math.max(0, a - 1); f.setRangeText('', a, z, 'end'); } else if (f.value.length < 9) f.setRangeText(t, a, z, 'end'); });
document.addEventListener('keydown', (e) => { if (!S || e.ctrlKey || e.metaKey || e.altKey) return; const ch = document.querySelectorAll('.choix button:not(:disabled)');
  if (e.key === 'Enter' && e.target.matches('input.champ')) { e.preventDefault(); const v = $('[data-a=valider],[data-a=avance]'); v?.click(); }
  else if (/^[1-4a-d]$/i.test(e.key) && ch.length && !e.target.matches('input,select')) ch[/\d/.test(e.key) ? e.key - 1 : e.key.toLowerCase().charCodeAt(0) - 97]?.click(); });
addEventListener('hashchange', () => { if (S?.mode === 'controle' && P.s) memoriser(); route(); });
const depart = (d) => { const s = d?.S || P.s; charger(s?.ch, () => { if (!valide(P.s)) P.s = null; if (valide(d?.S)) { S = d.S; P.s = S; seance(); } else route(false); }); };
const hot = window.claude?.hot; hot?.snapshot?.(() => { if (P.s && S && S.mode === 'controle') memoriser(); return { S: P.s && S ? S : null }; });
hot?.ready ? hot.ready(depart) : depart(hot?.data);
}
