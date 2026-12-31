// Plateforme Stud+ : accueil, chapitre, entraînement, contrôle blanc, erreurs à refaire
{
const { M, lire, egal, proche, hasard } = Maths, $ = (s) => document.querySelector(s), vue = $('#vue'), droite = $('#droite');
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const MAT = { maths: 'Maths', 'physique-chimie': 'Physique-chimie' }, TACTILE = matchMedia('(pointer:coarse)').matches, LONG = 8;
const CLE = 'studplus-entrainement-1';
// P : ce que l'appareil retient. n = derniers résultats par série, e = modèles à refaire, c = notes des contrôles, s = séance en cours
let P = { n: {}, e: [], c: [], s: null, mat: 'maths', niv: '2de' };
try { P = { ...P, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch {}
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(P)); } catch {} };
let S = null, tic = 0, dernier = null, efface = false;

const chap = (id) => CHAPITRES.find((c) => c.id === id);
const tire = ({ id, g }) => { const c = CHAPITRES.find((x) => x.questions.some((q) => q.id === id)), t = c.questions.find((q) => q.id === id), Q = t.f(hasard(g)); if (Q.choix) Q.ordre = hasard(g + 1).melange(Q.choix.map((_, i) => i)); return { ...Q, s: t.s, id, serie: c.series.find((s) => s.id === t.s) }; };
// une séance gardée n'est reprise que si toutes ses questions existent encore
const valide = (s) => !!s && !!chap(s.ch) && s.L.every((l) => chap(s.ch).questions.some((q) => q.id === l.id));
if (!valide(P.s)) P.s = null;
const graine = () => Math.floor(Math.random() * 2147483000) + 1;
const cle = (c, s) => c + '/' + s;
const bons = (c, s) => (P.n[cle(c, s)] || []).reduce((a, b) => a + b, 0);
const jauge = (p, l) => `<div class="jauge" role="img" aria-label="${l}"><i style="width:${Math.round(p * 100)}%"></i></div>`;
const pluriel = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`;
const pied = () => `<footer><div class="w"><a href="https://studplus.fr">Cours à domicile : studplus.fr</a>${efface ? `<span>Tout effacer ? <button class="lien" data-a="effacer">Oui</button> <button class="lien" data-a="garder">Non</button></span>` : `<button class="lien" data-a="demander">Effacer ma progression</button>`}</div></footer>`;
const montrer = (h, haut = true, enseance = false) => { clearInterval(tic); document.body.classList.toggle('enseance', enseance); vue.innerHTML = h; if (haut) { scrollTo(0, 0); vue.focus({ preventScroll: true }); } };

/* ---------- Accueil ---------- */
const reprise = () => { const s = P.s; if (!valide(s)) return ''; const f = s.R.filter(Boolean).length; return `<div class="reprise"><span>${s.mode === 'controle' ? 'Contrôle blanc en cours' : 'Série en cours'} : ${f} sur ${s.L.length}</span><button class="bt" data-a="reprendre">Reprendre</button></div>`; };
const accueil = (haut) => {
  droite.textContent = ''; document.title = 'Stud+ Entraînement';
  const L = CATALOGUE[P.mat][P.niv] || [], prets = CHAPITRES.filter((c) => c.matiere === P.mat && c.niveau === P.niv), bientot = L.filter((t) => !prets.some((c) => c.titre === t));
  montrer(`<div class="hero"><div class="w"><h1>Entraîne-toi en maths et en physique</h1><p>Des QCM et des réponses à trou, corrigés tout de suite. Les nombres changent à chaque fois.</p>
<div class="seg" role="group" aria-label="Matière">${Object.entries(MAT).map(([k, v]) => `<button data-a="mat" data-v="${k}" aria-pressed="${k === P.mat}">${v}</button>`).join('')}</div>
<div class="seg" role="group" aria-label="Niveau">${Object.keys(CATALOGUE[P.mat]).map((k) => `<button data-a="niv" data-v="${k}" aria-pressed="${k === P.niv}">${k}</button>`).join('')}</div></div></div>
<div class="w sec">${reprise()}<h2>${MAT[P.mat]}, ${P.niv}</h2>
${prets.map((c) => { const t = c.series.reduce((a, s) => a + bons(c.id, s.id), 0), T = c.series.length * LONG; return `<a class="carte ouvert" href="#${c.id}"><div><h3 style="font-size:30px">${c.titre}</h3><p>${c.intro}</p><div style="max-width:320px;margin-top:16px">${jauge(t / T, `Progression : ${Math.round(100 * t / T)} %`)}</div><p class="note">${t ? `${Math.round(100 * t / T)} % maîtrisé` : `${c.series.length} séries et un contrôle blanc`}</p></div><span class="bt j">${t ? 'Continuer' : 'Commencer'}</span></a>`; }).join('') || `<p style="margin-top:12px">Aucun chapitre n’est encore ouvert ici. Le premier est <button class="lien" style="color:inherit" data-a="premier">Équations, en maths 2de</button>.</p>`}
${bientot.length ? `<div class="mat"><h3>Bientôt dans ce niveau</h3><ol>${bientot.map((t) => `<li>${t}</li>`).join('')}</ol></div>` : ''}</div>${pied()}`, haut);
};

/* ---------- Chapitre ---------- */
const erreurs = (c) => P.e.filter((id) => c.questions.some((q) => q.id === id));
const chapitre = (c, haut) => {
  droite.textContent = `${MAT[c.matiere]}, ${c.niveau}`; document.title = `${c.titre} · Stud+ Entraînement`;
  const e = erreurs(c), notes = P.c.filter((x) => x.ch === c.id), suite = c.series.find((s) => bons(c.id, s.id) < LONG - 1)?.id;
  montrer(`<div class="hero"><div class="w"><a class="retour" href="#">← Tous les chapitres</a><h1>${c.titre}</h1><p>${c.intro}</p></div></div>
<div class="w sec">${reprise()}<h2>S’entraîner par série</h2><ul class="series">${c.series.map((s) => { const b = bons(c.id, s.id), f = (P.n[cle(c.id, s.id)] || []).length; return `<li><div><h3>${s.titre}</h3><p>${s.but}</p></div><button class="bt ${s.id === suite ? 'j' : 'b'}" data-a="serie" data-v="${s.id}" aria-label="S’entraîner : ${s.titre}">${f ? 'Refaire' : 'Commencer'}</button><div class="bas">${jauge(b / LONG, `${b} sur ${LONG}`)}<span>${f ? `${b} juste${b > 1 ? 's' : ''} sur ${f}` : 'Pas encore commencé'}</span></div></li>`; }).join('')}</ul></div>
<div class="w sec duo"><div class="carte" style="background:var(--jaune)"><h2>Contrôle blanc</h2><p>10 questions sur tout le chapitre, en ${c.controle.minutes} minutes. La correction arrive à la fin.</p>${notes.length ? `<p class="note" style="color:inherit"><strong>Dernière note : ${notes.at(-1).note} sur 20</strong></p>` : ''}<button class="bt" data-a="controle">Lancer le contrôle</button></div>
<div class="carte"><h2>${e.length ? 'Tes erreurs' : 'Tout mélangé'}</h2><p>${e.length ? `${pluriel(e.length, 'type')} de question à refaire, avec d’autres nombres.` : '10 questions au hasard dans tout le chapitre.'}</p>${e.length ? '<button class="bt j" data-a="erreurs">Refaire mes erreurs</button>' : '<button class="bt j" data-a="melange">C’est parti</button>'}</div></div>
<div class="w sec"><h2 style="margin-bottom:10px">Les méthodes</h2>${c.series.map((s) => `<details><summary>${s.titre}</summary><div class="dans">${methode(s)}</div></details>`).join('')}</div>${pied()}`, haut);
};
const etapes = (l) => `<ol class="etapes">${l.map((x) => `<li>${x}</li>`).join('')}</ol>`;
const methode = (s) => `<ul class="methode">${s.methode.map((x) => `<li>${x}</li>`).join('')}</ul>${etapes(s.exemple).replace('class="etapes"', 'class="etapes" style="border:2px solid var(--trait)"')}<p class="piege"><strong>Le piège :</strong> ${s.piege}</p>`;

/* ---------- Séances ---------- */
const choisir = (c, mode, serie) => {
  const R = hasard(graine()), de = (s) => c.questions.filter((q) => q.s === s).map((q) => q.id); let ids;
  if (mode === 'serie') { ids = R.melange(de(serie)); while (ids.length < LONG) ids.push(R.un(ids)); ids = ids.slice(0, LONG); }
  else if (mode === 'erreurs') ids = R.melange(erreurs(c)).slice(0, 10);
  else ids = R.melange(c.series.flatMap((s) => R.melange(de(s.id)).slice(0, c.controle[s.id])));
  if (mode === 'controle') { const o = c.series.map((s) => s.id), rg = (id) => o.indexOf(c.questions.find((q) => q.id === id).s); ids.sort((a, b) => rg(a) - rg(b)); }
  return ids.map((id) => ({ id, g: graine() }));
};
const lancer = (mode, serie) => { const c = chap(location.hash.slice(1)); S = { ch: c.id, mode, serie, L: choisir(c, mode, serie), i: 0, R: [] }; if (mode === 'controle') S.fin = Date.now() + c.controle.minutes * 60000; P.s = S; garder(); seance(); };

const lettre = (i) => 'ABCD'[i];
const enonce = (Q, r, juge) => Q.q.replace(/\[\[(\d)\]\]/g, (_, k) => { const c = Q.champs[k], v = r?.rep?.[k] ?? '', cl = juge ? (r.par[k] ? ' ok' : ' ko') : '', d = juge ? ' disabled' : '';
  return c.opts ? `<select class="champ${cl}" id="c${k}" aria-label="Trou ${+k + 1}"${d}><option value="">choisis…</option>${c.opts.map((o, j) => `<option value="${j}"${String(j) === String(v) ? ' selected' : ''}>${o}</option>`).join('')}</select>`
    : `<input class="champ${cl}" id="c${k}" value="${esc(v)}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"${TACTILE ? ' inputmode="none"' : ''} aria-label="Réponse ${+k + 1}"${d}>`; });
const boutons = (Q, r, juge) => `<div class="choix">${Q.ordre.map((j, p) => `<button data-a="choix" data-v="${j}" class="${juge ? (j === 0 ? 'ok' : r.rep === j ? 'ko' : '') : r?.rep === j ? 'pris' : ''}"${juge ? ' disabled' : ''}><b>${lettre(p)}</b><span>${Q.choix[j][0]}</span></button>`).join('')}</div>`;
const clavier = (seul, ctrl) => TACTILE ? `<div class="clavier" aria-label="Clavier de calcul">${[1, 2, 3, '−', 4, 5, 6, '/', 7, 8, 9, ',', '⌫', 0].map((t) => `<button type="button" data-t="${t}"${t === '⌫' ? ' aria-label="Effacer"' : t === '/' ? ' aria-label="Barre de fraction"' : t === '−' ? ' aria-label="Moins"' : ''}>${t}</button>`).join('')}${!seul ? '<button type="button" class="n" data-t="suite">Trou suivant</button>' : ctrl ? '' : '<button type="button" class="n" data-a="valider">Valider</button>'}</div>` : '';

const juger = (Q, rep) => {
  if (Q.choix) return { rep, ok: rep === 0, msg: rep ? Q.choix[rep]?.[1] : '' };
  const L = Q.champs.map((c, k) => (c.opts ? (rep[k] === '' || rep[k] == null ? null : +rep[k]) : lire(rep[k] ?? ''))), C = Q.champs; let par;
  if (Q.ens) { const pris = new Set(); par = L.map((v) => { const j = v ? C.findIndex((c, i) => !pris.has(i) && egal(c.v, v)) : -1; if (j >= 0) pris.add(j); return j >= 0; }); }
  else par = L.map((v, k) => (C[k].opts ? v === C[k].v : !!v && egal(v, C[k].v)));
  const ok = par.every(Boolean); let msg = '';
  if (!ok && !C[0].opts) {
    const faux = L.map((v, k) => (par[k] ? null : v));
    const e = (Q.err || []).find(([v]) => (Q.ens ? faux : faux.slice(0, 1)).some((x) => x && egal(x, v)));
    if (Q.ens && L.length > 1 && L[0] && L[1] && egal(L[0], L[1])) msg = 'Tu as écrit deux fois la même solution. Il y en a une autre.';
    else if (e) msg = e[1];
    else if (faux.some((x, k) => x && (Q.ens ? C : [C[k]]).some((c) => c.v[1] !== 1 && proche(x, c.v)))) msg = 'C’est une valeur arrondie. Donne la valeur exacte, sous forme de fraction.';
  }
  return { rep, ok, par, msg };
};
const lireChamps = (Q) => Q.champs.map((_, k) => $('#c' + k).value.trim());
const noter = (Q, ok) => { const k = cle(S.ch, Q.s); P.n[k] = [...(P.n[k] || []), ok ? 1 : 0].slice(-LONG); P.e = P.e.filter((x) => x !== Q.id); if (!ok) P.e.push(Q.id); };

const temps = () => { const r = Math.max(0, Math.round((S.fin - Date.now()) / 1000)); return `${Math.floor(r / 60)} min ${String(r % 60).padStart(2, '0')}`; };
const seance = (haut = true) => {
  const c = chap(S.ch), Q = tire(S.L[S.i]), r = S.R[S.i], N = S.L.length, ctrl = S.mode === 'controle', juge = !ctrl && !!r; dernier = null; droite.textContent = ctrl ? 'Contrôle blanc' : c.titre;
  const reste = ctrl ? S.L.filter((_, i) => !plein(S.R[i])).length : 0;
  montrer(`<div class="w"><div class="barre"><button class="x" data-a="quitter" aria-label="Quitter">×</button>${jauge((ctrl ? N - reste : S.i + (juge ? 1 : 0)) / N, `Question ${S.i + 1} sur ${N}`)}<strong ${ctrl ? 'id="temps"' : ''}>${ctrl ? temps() : `${S.i + 1} / ${N}`}</strong></div>
${ctrl ? `<div class="pas">${S.L.map((_, i) => `<button data-a="aller" data-v="${i}" class="${plein(S.R[i]) ? 'fait' : ''}"${i === S.i ? ' aria-current="step"' : ''} aria-label="Question ${i + 1}">${i + 1}</button>`).join('')}</div>` : ''}
<div class="q"><p class="note">${Q.serie.titre}</p><div class="en">${enonce(Q, r, juge)}</div>${Q.choix ? boutons(Q, r, juge) : ''}${Q.champs?.some((x) => x.v && !x.opts) && !juge ? clavier(Q.champs.length === 1, ctrl) : ''}<p class="alerte" role="alert" hidden></p>
${juge ? `<div class="retours${r.ok ? '' : ' ko'}" id="retours"><h3>${r.ok ? 'Bonne réponse !' : 'Pas tout à fait'}</h3>${r.msg ? `<p>${r.msg}</p>` : ''}${etapes(Q.exp)}</div><div class="act"><button class="bt j" data-a="suivant">${S.i + 1 < N ? 'Question suivante' : 'Voir mon résultat'}</button>${r.ok ? '' : '<button class="bt b" data-a="pareil">Une autre du même type</button>'}</div>`
    : ctrl ? `<div class="act">${S.i + 1 < N ? '<button class="bt j" data-a="avance">Question suivante</button>' : ''}<button class="bt${S.i + 1 < N ? ' b' : ' j'}" data-a="rendre">Rendre ma copie</button></div>`
      : Q.champs ? `<div class="act"><button class="bt j" data-a="valider"${TACTILE && Q.champs.length === 1 && !Q.champs[0].opts ? ' hidden' : ''}>Valider</button><button class="lien" data-a="saispas">Je ne sais pas</button></div>` : '<div class="act"><button class="lien" data-a="saispas">Je ne sais pas</button></div>'}
${juge ? '' : ctrl ? '' : `<details style="margin-top:26px"><summary>Revoir la méthode</summary><div class="dans">${methode(Q.serie)}</div></details>`}</div></div>`, haut, true);
  if (juge) { $('#annonce').textContent = r.ok ? 'Bonne réponse' : 'Mauvaise réponse'; if (!haut) $('#retours').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); $('[data-a=suivant]').focus({ preventScroll: true }); }
  else { const f = $('input.champ'); if (f) { dernier = f; f.focus({ preventScroll: true }); } }
  if (ctrl) tic = setInterval(() => { if (Date.now() >= S.fin) return rendre(true); $('#temps').textContent = temps(); }, 1000);
};
const plein = (r) => !!r && (Array.isArray(r.rep) ? r.rep.some((x) => x !== '') : r.rep != null);
const memoriser = () => { const Q = tire(S.L[S.i]); if (Q.champs && $('#c0')) S.R[S.i] = { rep: lireChamps(Q) }; garder(); };
const alerte = (t) => { const a = $('.alerte'); a.textContent = t; a.hidden = false; };
const repondre = (rep) => { const Q = tire(S.L[S.i]); S.R[S.i] = juger(Q, rep); noter(Q, S.R[S.i].ok); garder(); seance(false); };
const valider = () => { const Q = tire(S.L[S.i]), v = lireChamps(Q), k = v.indexOf(''); if (k >= 0) { alerte(Q.champs.length > 1 ? 'Remplis tous les trous avant de valider.' : 'Écris ta réponse avant de valider.'); $('#c' + k).focus(); return; }
  const m = v.findIndex((x, i) => !Q.champs[i].opts && !lire(x)); if (m >= 0) { alerte(`Je n’ai pas compris « ${v[m]} ». Écris un nombre, comme −3, 0,5 ou 7/2.`); $('#c' + m).focus(); return; } repondre(v); };
let sur = false;
const rendre = (force) => { if (!force) memoriser(); else if ($('#c0')) memoriser(); const vides = S.L.filter((_, i) => !plein(S.R[i])).length;
  if (vides && !force && !sur) { sur = true; alerte(`Il reste ${pluriel(vides, 'question')} sans réponse. Appuie encore une fois pour rendre quand même.`); return; } sur = false;
  S.R = S.L.map((l, i) => { const Q = tire(l), r = juger(Q, S.R[i]?.rep ?? (Q.choix ? null : Q.champs.map(() => ''))); noter(Q, r.ok); return r; });
  S.temps = !!force; const n = S.R.filter((r) => r.ok).length; P.c = [...P.c, { ch: S.ch, d: Date.now(), note: Math.round(20 * n / S.L.length * 2) / 2 }].slice(-30); bilan(); };

/* ---------- Bilan ---------- */
const bilan = () => { const c = chap(S.ch), n = S.R.filter((r) => r?.ok).length, N = S.L.length, ctrl = S.mode === 'controle', B = S; P.s = null; garder(); droite.textContent = c.titre;
  const Qs = S.L.map(tire), faux = {}; Qs.forEach((Q, i) => { if (!S.R[i]?.ok) faux[Q.s] = (faux[Q.s] || 0) + 1; }); const pire = Object.entries(faux).sort((a, b) => b[1] - a[1])[0], sp = pire && c.series.find((s) => s.id === pire[0]);
  montrer(`<div class="hero"><div class="w">${ctrl ? '<h2>Ta note</h2>' : '<h2>Ton score</h2>'}<div class="score">${ctrl ? String(P.c.at(-1).note).replace('.', ',') : n}<small> sur ${ctrl ? 20 : N}</small></div><p>${B.temps ? 'Le temps est écoulé, ta copie a été rendue. ' : ''}${ctrl ? `${pluriel(n, 'question')} ${n > 1 ? 'justes' : 'juste'} sur ${N}. ` : ''}${n === N ? 'Aucune erreur, tu peux passer à la suite.' : sp && S.mode !== 'serie' ? `À revoir en premier : <strong>${sp.titre.toLowerCase()}</strong>.` : 'Ouvre une question pour voir la correction.'}</p>
<div class="act">${n < N && erreurs(c).length ? '<button class="bt" data-a="erreurs">Refaire mes erreurs</button>' : ''}<button class="bt b" data-a="encore">${ctrl ? 'Un autre contrôle' : 'Refaire une série'}</button><button class="bt b" data-a="chapitre">Retour au chapitre</button></div></div></div>
<div class="w sec"><h2 style="margin-bottom:8px">La correction</h2>${Qs.map((Q, i) => { const r = S.R[i] || { ok: false }; return `<details><summary><span class="v${r.ok ? '' : ' ko'}">${r.ok ? '✓' : '×'}</span><span class="sr">${r.ok ? 'juste' : 'faux'}</span>Question ${i + 1} · ${Q.serie.titre}</summary><div class="dans">${Q.q.replace(/\[\[(\d)\]\]/g, (_, k) => { const v = r.rep?.[k], o = Q.champs[k].opts; return `<span class="vide">${v == null || v === '' ? '?' : esc(o ? o[v] : v)}</span>`; })}${Q.choix ? `<p>Ta réponse : ${r.rep == null ? 'aucune' : Q.choix[r.rep][0]}</p>` : ''}${r.msg ? `<p style="margin-top:8px">${r.msg}</p>` : ''}${etapes(Q.exp).replace('class="etapes"', 'class="etapes" style="border:2px solid var(--trait)"')}</div></details>`; }).join('')}</div>${pied()}`);
};

/* ---------- Actions ---------- */
const route = (haut = true) => { const h = location.hash.slice(1), c = chap(h); S = null; c ? chapitre(c, haut) : accueil(haut); };
const A = {
  mat: (v) => { P.mat = v; garder(); accueil(false); }, niv: (v) => { P.niv = v; garder(); accueil(false); }, premier: () => { P.mat = 'maths'; P.niv = '2de'; garder(); accueil(false); },
  serie: (v) => lancer('serie', v), controle: () => lancer('controle'), erreurs: () => lancer('erreurs'), melange: () => lancer('melange'),
  encore: () => lancer(S.mode === 'erreurs' ? 'melange' : S.mode, S.serie), chapitre: () => route(),
  reprendre: () => { S = P.s; if (location.hash.slice(1) !== S.ch) { history.replaceState(null, '', '#' + S.ch); } S.mode === 'controle' && Date.now() >= S.fin ? rendre(true) : seance(); },
  quitter: () => { if (S.mode === 'controle') memoriser(); P.s = S.R.some(Boolean) ? S : null; garder(); route(); },
  choix: (v) => { if (S.mode === 'controle') { S.R[S.i] = { rep: +v }; garder(); seance(false); } else repondre(+v); },
  valider, saispas: () => { const Q = tire(S.L[S.i]); repondre(Q.choix ? null : Q.champs.map(() => '')); },
  suivant: () => { if (S.i + 1 < S.L.length) { S.i++; garder(); seance(); } else bilan(); },
  pareil: () => { S.L.splice(S.i + 1, 0, { id: S.L[S.i].id, g: graine() }); S.i++; garder(); seance(); },
  aller: (v) => { memoriser(); sur = false; S.i = +v; seance(); }, avance: () => { memoriser(); sur = false; S.i++; seance(); }, rendre: () => rendre(false),
  demander: () => { efface = true; route(false); }, garder: () => { efface = false; route(false); }, effacer: () => { P = { ...P, n: {}, e: [], c: [], s: null }; efface = false; garder(); route(); },
};
document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a]?.(b.dataset.v); });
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
const depart = (d) => { if (valide(d?.S)) { S = d.S; P.s = S; seance(); } else route(false); };
const hot = window.claude?.hot; hot?.snapshot?.(() => { if (P.s && S && S.mode === 'controle') memoriser(); return { S: P.s && S ? S : null }; });
hot?.ready ? hot.ready(depart) : depart(hot?.data);
}
