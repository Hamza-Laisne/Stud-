// Vidéos « flash » : 3 questions, la première visible dès la première image (29 s) ; et « Où est l'erreur ? » (13 s).
// node marketing/outils/generer-flash.js, puis CRF=23 node marketing/outils/exporter-videos.js 'flash-|erreur-'
const fs = require('fs'), path = require('path');
const { decor, logo, corpsQcm, html, nu, n2, ins } = require('./generer-videos-courtes');
const { FLASH, ERREURS } = require('./flash-questions');
const HTM = { '6e': '6<sup>e</sup>', '5e': '5<sup>e</sup>', '4e': '4<sup>e</sup>', '3e': '3<sup>e</sup>', '2nde': '2<sup>nde</sup>', '1re': '1<sup>re</sup>', Terminale: 'Terminale', pieges: 'pièges' };
const PERM = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0], [1, 0, 2]]; // place de la bonne réponse aux trois questions
const voix = (k, t) => [`../audio/voix-reponse-${'abc'[k]}.mp3`, n2(t)];
// Début vivant : la question rebondit dès la première image, les réponses arrivent une par une, le compte à rebours bouge chaque seconde
const VIF = `<style>@keyframes saut{0%{transform:scale(.84)}45%{transform:scale(1.05)}100%{transform:none}}@keyframes glisse{from{opacity:0;transform:translateX(160px)}to{opacity:1;transform:none}}@keyframes tape{0%{opacity:1;transform:scale(1.4)}30%,99%{opacity:1;transform:none}100%{opacity:0}}
.qd{transform-origin:0 50%}.cpt{position:absolute;left:425px;width:190px;height:190px;border-radius:50%;background:var(--ink,#0A0F1F);color:#FFC531}.cpt b{position:absolute;inset:0;display:grid;place-items:center;font:800 124px/1 var(--font-display);opacity:0}</style>`;
const vif = (h, o, R, n, y, fond) => h
  .replace(/<p class="a qd" style="/, `<p class="a qd" style="animation:saut .45s ${n2(o)}s both;`)
  .replace(/<div class="dch" style="animation:/g, () => `<div class="dch" style="animation:glisse .28s ${n2(o + .05 + .16 * fond.k++)}s backwards,`)
  .replace(/animation:bar [\d.]+s [\d.]+s/, `animation:bar ${n}s ${n2(o + R - n)}s`)
  + `<div class="cpt" style="top:${y}px;animation:out .15s ${n2(o + R - .15)}s forwards">${Array.from({ length: n }, (_, k) => `<b style="animation:tape ${k ? 1 : n2(1 + R - n)}s ${n2(o + (k ? R - n + k : 0))}s forwards">${n - k}</b>`).join('')}</div>`;
const sonVif = (o, R, n) => [...[.05, .21, .37].map((t, k) => [n2(o + t), 'pop', .7, 1 + k * .12]), ...Array.from({ length: n - 1 }, (_, k) => [n2(o + R - n + k + 1), 'tick', k === n - 2 ? 1.2 : .8, k === n - 2 ? 1.35 : 1]), [n2(o + R), 'ding', 1, 1], [n2(o + R + .7), 'pop', .7, 1]];
// Accroche : « Contrôle surprise ! » seule à l'écran avec sa voix, puis la question et le minuteur en silence
const A0 = +(process.env.A0 || 1.95), VOIX = process.env.VOIX || 'voix-cri-loulou1';
const CH = +(process.env.CH || .83); // instant où la pile de copies claque, pile sur « surprise ! »
const PILE = [[96, 700], [70, 740], [110, 690], [84, 720], [60, 736], [100, 704], [78, 726], [92, 700]]; // décalage et largeur de chaque paquet
const accroche = (mat, niv, j) => `<style>@keyframes tampon{0%{transform:rotate(-5deg) scale(1.2)}35%{transform:rotate(-5deg) scale(.97)}100%{transform:rotate(-5deg)}}@keyframes frappe{0%{opacity:0;transform:scale(1.9)}70%{opacity:1;transform:scale(.95)}100%{opacity:1;transform:none}}@keyframes sec{0%,100%{transform:none}15%{transform:translate(-20px,16px)}35%{transform:translate(18px,-10px)}55%{transform:translate(-12px,6px)}75%{transform:translate(8px,-3px)}}@keyframes tombe{from{transform:translateY(-1750px) rotate(-7deg)}to{transform:none}}
.sc{position:absolute;inset:0;animation:sec .4s ${CH}s linear both}.cs{position:absolute;left:70px;top:480px;width:900px}.cs>div{animation:tampon .4s both;background:${j ? '#fff' : '#FFC531'};color:#0A0F1F;border:8px solid #0A0F1F;border-radius:38px;box-shadow:16px 16px 0 #0A0F1F;padding:54px 30px 62px;text-align:center;font:800 158px/.98 var(--font-display);letter-spacing:-.045em}.cs span{display:block}.cs span+span{animation:frappe .16s ${n2(CH - .1)}s linear both}
.pl{position:absolute;left:80px;top:1090px;width:880px;height:360px;animation:tombe .2s ${n2(CH - .2)}s cubic-bezier(.5,0,1,.6) both}.pl i{position:absolute;height:46px;background:#fff;border:7px solid #0A0F1F;border-radius:8px}.pl b{position:absolute;left:0;right:0;margin:0 auto;top:118px;width:max-content;min-width:474px;padding:18px 40px 22px;border:7px solid #0A0F1F;border-radius:20px;background:#0A0F1F;color:#fff;text-align:center;font:800 66px/1 var(--font-display);letter-spacing:-.02em;white-space:nowrap}
.bu{position:absolute;left:62px;top:1424px;width:892px;height:16px;border-radius:8px;background:#0A0F1F}</style>
<section style="animation:out .12s ${n2(A0 - .12)}s forwards"><div class="sc"><div class="bu"></div><div class="pl">${PILE.map(([x, l], k) => `<i style="left:${x}px;width:${l}px;top:${k * 39 + 19}px"></i>`).join('')}<b>${mat}, ${niv}</b></div><div class="cs"><div><span>Contrôle</span><span>surprise&nbsp;!</span></div></div></div></section>`;
const rang = {}, liste = [];
FLASH.forEach(([niv, qs, sec = 5], i) => { // sec : secondes pour répondre
  const maths = qs[0][0] === 'Maths', cle = (maths ? 'maths-' : 'pc-') + niv.toLowerCase(), v = rang[cle] = (rang[cle] || 0) + 1, nom = `flash-${cle}-${v}`;
  const j = i % 2 === 1 || niv === 'pieges', R = n2(sec + .6), Q = n2(R + (sec > 5 ? 4.4 : 3.5)), T = (k) => n2(A0 + k * Q), F = T(3), D = n2(F + 3.8);
  const L = qs.map(([mat, q, [bon, x, y], tit, ex, exe], k) => { const ok = PERM[(i * 5 + (i / 6 | 0)) % 6][k], ch = [x, y]; ch.splice(ok, 0, bon); return ['', mat, HTM[niv], q, ch, ok, tit, ex, exe]; });
  const pts = (k) => `<div class="pts">${[0, 1, 2].map((x) => `<i class="${x === k ? 'ici' : x < k ? 'fait' : ''}">${x + 1}</i>`).join('')}</div>`;
  const sons = [...L.flatMap((_, k) => [[n2(T(k) - .1), 'whoosh', .7, 1], ...sonVif(T(k), R, sec)]), [n2(F - .1), 'whoosh', .8, 1], [n2(F + .1), 'pop', .8, 1]];
  html(nom, `Flash · ${nom}`, D, 1.5, sons, j, `${VIF}${decor(i, !maths, j)}${logo(j)}
${accroche(maths ? 'Maths' : 'Physique', niv === 'Terminale' ? 'terminale' : HTM[niv], j)}
${L.map((l, k) => `<section style="animation:inn .15s ${T(k)}s both,out .15s ${n2(T(k + 1) - .15)}s forwards">${pts(k)}${vif(corpsQcm(l, T(k), R), T(k), R, sec, 1370, { k: 0 })}</section>`).join('\n')}
<p class="a in" style="top:640px"><span style="animation:up .3s ${n2(F + .05)}s both">Alors,</span><span style="animation:up .3s ${n2(F + .3)}s both"><em>3 sur 3&nbsp;?</em></span><span style="animation:up .3s ${n2(F + 1.5)}s both;font-size:64px;letter-spacing:-.02em;margin-top:44px;white-space:nowrap">Ton score en commentaire.</span></p>`, '',
  [[`../audio/${VOIX}.mp3`, .06], ...L.map((l, k) => voix(l[5], T(k) + R + .3)), ['../audio/voix-fin-a.mp3', n2(F + .3)]]);
  liste.push({ id: nom, type: 'flash', niv, mat: maths ? 'maths' : 'pc', questions: L.map((l) => `${nu(l[3])}`) });
});
const AE = +(process.env.AE || 1.3);
const accrocheE = (mat, niv, j) => `<style>.fe{position:absolute;left:120px;top:900px;width:780px;height:560px;background:#fff;border:8px solid #0A0F1F;border-radius:26px;box-shadow:14px 14px 0 #0A0F1F;transform:rotate(3deg);animation:monte .3s cubic-bezier(.2,.9,.3,1.2) backwards}@keyframes monte{from{transform:translateY(500px) rotate(9deg)}}.fe svg{position:absolute;inset:0;width:100%;height:100%}.fe .rg{stroke-dasharray:1700;animation:trace .4s .55s linear both}@keyframes trace{from{stroke-dashoffset:1700}to{stroke-dashoffset:0}}.ce{position:absolute;left:70px;top:480px;width:900px}.ce>div{animation:tp .4s both;background:${j ? '#fff' : '#FFC531'};color:#0A0F1F;border:8px solid #0A0F1F;border-radius:38px;box-shadow:16px 16px 0 #0A0F1F;padding:48px 30px 58px;text-align:center;font:800 158px/.98 var(--font-display);letter-spacing:-.045em;white-space:nowrap}.ce span{display:block}@keyframes tp{0%{transform:rotate(-4deg) scale(1.2)}35%{transform:rotate(-4deg) scale(.97)}100%{transform:rotate(-4deg)}}</style>
<section style="animation:out .12s ${n2(AE - .12)}s forwards"><div class="fe"><svg viewBox="0 0 780 560" fill="none" stroke="#0A0F1F" stroke-width="16" stroke-linecap="round"><path d="M90 150H520M90 270H610M90 390H470" stroke="#C9CDD6"/><path class="rg" d="M60 270C60 205 190 200 350 200S690 210 690 272 540 338 360 338 60 335 60 268" stroke="#E5383B" stroke-width="14"/></svg></div><div class="ce"><div><span>Où est</span><span>l’erreur&nbsp;?</span></div></div></section>`;
const cssE = `<style>@keyframes err{to{background:#FF8A7E}}.en{position:absolute;left:80px;top:712px;width:880px;font:700 58px/1.1 var(--font-body);letter-spacing:-.02em;white-space:nowrap}.er .dch{min-height:140px;padding:12px 34px;font-size:84px}</style>
<script>addEventListener('DOMContentLoaded',()=>document.fonts.ready.then(()=>{const e=document.querySelector('.en');let p=58;while(e.scrollWidth>880&&p>34)e.style.fontSize=(p-=2)+'px'}))</script>`;
ERREURS.forEach(([niv, mat, enonce, li, ko, tit, ex, exe], i) => {
  const nom = `erreur-${String(i + 1).padStart(2, '0')}`, j = i % 2 === 1, R = n2(AE + 7.6), D = n2(AE + 13.6);
  const corps = `${VIF}${cssE}${accrocheE(mat, niv, j)}<section style="animation:inn .15s ${AE}s both">` + vif(`<span class="niv">${mat} · ${HTM[niv]}</span><p class="a qd" style="top:585px">Où est l’erreur&nbsp;?</p><p class="en">${ins(enonce)}</p>
<div class="a duel trois er" style="top:810px">${li.map((t, k) => `<div class="dch" style="animation:${k === ko ? 'err' : 'mal'} .35s ${R}s both"><i>${'ABC'[k]}</i><span>${ins(t)}</span></div>`).join('')}</div>
<div class="t" style="top:1345px;animation:out .15s ${n2(R - .15)}s forwards"><i style="animation:bar 7s ${n2(AE + .6)}s linear forwards"></i></div>
<div class="a car cd" style="top:1330px;animation:up .4s ${n2(R + .7)}s both"><b>${ins(tit)}</b><p>${ins(ex)}</p><p>${ins(exe)}</p></div>`, AE, 7.6, 7, 1410, { k: 0 }) + '</section>';
  html(nom, `Où est l'erreur · ${nom}`, D, 1.2, [[.02, 'whoosh', .7, 1], [.55, 'pop', .6, .9], [n2(AE - .1), 'whoosh', .7, 1], ...sonVif(AE, 7.6, 7)], j, `${decor(i + 2, mat !== 'Maths', j)}${logo(j)}${corps}`, '', [[`../audio/${process.env.VE || 'voix-erreur-legere'}.mp3`, .06], voix(ko, R + .3)]);
  liste.push({ id: nom, type: 'erreur', niv, mat: mat === 'Maths' ? 'maths' : 'pc', questions: [nu(enonce)] });
});
// « Où est l'erreur ? » en 3 manches : trois calculs presque identiques, un seul est faux
const { TRIOS } = require('./flash-questions');
TRIOS.forEach(([niv, mat, manches], i) => {
  const nom = `trio-${niv.toLowerCase()}-${i + 1}`, j = i % 2 === 0, N = [4, 5, 5], T = [AE];
  N.forEach((n, k) => T.push(n2(T[k] + n + 3.1)));
  const D = n2(T[3] + .3), R = (k) => n2(N[k] + .5);
  const css = `<style>@keyframes err{to{background:#FF8A7E}}.er .dch{min-height:160px;padding:14px 38px;font-size:88px;white-space:nowrap}</style>`;
  const pts = (k) => `<div class="pts">${[0, 1, 2].map((x) => `<i class="${x === k ? 'ici' : x < k ? 'fait' : ''}">${x + 1}</i>`).join('')}</div>`;
  const vue = ([li, ko, tit, ex], k) => `<section style="animation:inn .15s ${T[k]}s both${k < 2 ? `,out .15s ${n2(T[k + 1] - .15)}s forwards` : ''}">${pts(k)}` + vif(`<span class="niv">${mat} · ${HTM[niv]}</span><p class="a qd" style="top:585px">Laquelle est fausse&nbsp;?</p>
<div class="a duel trois er" style="top:720px">${li.map((l, x) => `<div class="dch" style="animation:${x === ko ? 'err' : 'mal'} .35s ${n2(T[k] + R(k))}s both"><i>${'ABC'[x]}</i><span>${ins(l)}</span></div>`).join('')}</div>
<div class="t" style="top:1320px;animation:out .15s ${n2(T[k] + R(k) - .15)}s forwards"><i style="animation:bar 5s 1s linear forwards"></i></div>
<div class="a car cd" style="top:1310px;animation:up .3s ${n2(T[k] + R(k) + .4)}s both"><b>${ins(tit)}</b><p>${ins(ex)}</p></div>`, T[k], R(k), N[k], 1385, { k: 0 }) + '</section>';
  const sons = [[.02, 'whoosh', .7, 1], [.55, 'pop', .6, .9], ...N.flatMap((n, k) => [[n2(T[k] - .1), 'whoosh', .7, 1], ...sonVif(T[k], R(k), n)])];
  html(nom, `Où est l'erreur · ${nom}`, D, 1.2, sons, j, `${VIF}${css}${decor(i + 2, mat !== 'Maths', j)}${logo(j)}${accrocheE(mat, niv, j)}${manches.map(vue).join('\n')}`, '', [[`../audio/${process.env.VE || 'voix-erreur-legere'}.mp3`, .06], ...manches.map((m, k) => voix(m[1], T[k] + R(k) + .2))]);
});
// « Vrai ou faux ? » : trois affirmations, une seule phrase à lire à la fois, 6 secondes pour répondre
const { VRAIFAUX } = require('./flash-questions');
const accrocheVF = `<style>.vo{position:absolute;left:70px;top:480px;width:900px}.vo>div{animation:tpv .4s both;background:#fff;color:#0A0F1F;border:8px solid #0A0F1F;border-radius:38px;box-shadow:16px 16px 0 #0A0F1F;padding:48px 30px 58px;text-align:center;font:800 176px/.98 var(--font-display);letter-spacing:-.045em}.vo span{display:block}@keyframes tpv{0%{transform:rotate(-4deg) scale(1.2)}35%{transform:rotate(-4deg) scale(.97)}100%{transform:rotate(-4deg)}}@keyframes monv{from{transform:translateY(700px)}}
.cx{position:absolute;top:1010px;width:380px;height:380px;border:8px solid #0A0F1F;border-radius:44px;box-shadow:14px 14px 0 #0A0F1F}.cx svg{position:absolute;inset:0;width:100%;height:100%}</style>
<section style="animation:out .12s ${n2(AE - .12)}s forwards"><div style="position:absolute;inset:0;animation:monv .3s .05s cubic-bezier(.2,.9,.3,1.2) backwards"><div class="cx" style="left:110px;background:#fff;transform:rotate(-5deg)"><svg viewBox="0 0 380 380" fill="none" stroke="#0B7A5C" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"><path d="M95 200L165 270L290 120"/></svg></div></div><div style="position:absolute;inset:0;animation:monv .3s .3s cubic-bezier(.2,.9,.3,1.2) backwards"><div class="cx" style="left:560px;background:#fff;transform:rotate(5deg)"><svg viewBox="0 0 380 380" fill="none" stroke="#D93A2B" stroke-width="46" stroke-linecap="round"><path d="M115 115L265 265M265 115L115 265"/></svg></div></div><div class="vo"><div><span>Vrai ou</span><span>faux&nbsp;?</span></div></div></section>`;
VRAIFAUX.forEach(([mat, niv, phrases], i) => {
  const nom = `vraifaux-${i + 1}`, j = i % 2 === 0, N = 6, R = 6.6, Q = 9.3, T = (k) => n2(AE + k * Q), F = T(3), D = n2(F + 3.6);
  const css = `<style>.dit{top:585px;height:450px;display:flex;align-items:center;font:800 112px/1.06 var(--font-display);letter-spacing:-.04em}.dit span{text-wrap:balance}.bt{top:1075px;display:grid;grid-template-columns:1fr 1fr;gap:34px}.bt div{background:#fff;border:6px solid var(--ink);border-radius:34px;box-shadow:11px 11px 0 var(--ink);text-align:center;padding:36px 0 48px;font:800 100px/1 var(--font-display);letter-spacing:-.035em}</style>`;
  const pts = (k) => `<div class="pts">${[0, 1, 2].map((x) => `<i class="${x === k ? 'ici' : x < k ? 'fait' : ''}">${x + 1}</i>`).join('')}</div>`;
  const vue = ([ph, vrai, tit, ex], k) => { const o = T(k), r = n2(o + R), bt = (t, ok, d) => `<div style="animation:glisse .28s ${n2(o + d)}s backwards,${ok ? 'bon' : 'mal'} .35s ${r}s forwards">${t}</div>`;
    return `<section style="animation:inn .15s ${o}s both,out .15s ${n2(T(k + 1) - .15)}s forwards">${pts(k)}` + vif(`<span class="niv">${mat} · ${niv}</span><p class="a dit" style="animation:saut .45s ${o}s both;transform-origin:0 50%"><span>${ins(ph)}</span></p>
<div class="a bt">${bt('Vrai', vrai, .3)}${bt('Faux', !vrai, .45)}</div>
<div class="t" style="top:1320px;animation:out .15s ${n2(r - .15)}s forwards"><i style="animation:bar 5s 1s linear forwards"></i></div>
<div class="a car cd" style="top:1310px;animation:up .3s ${n2(r + .4)}s both"><b>${ins(tit)}</b><p>${ins(ex)}</p></div>`, o, R, N, 1385, { k: 0 }) + '</section>'; };
  const sons = [[.05, 'whoosh', .7, 1], [.2, 'pop', .6, .9], [.45, 'pop', .6, 1.1], ...[0, 1, 2].flatMap((k) => [[n2(T(k) - .1), 'whoosh', .7, 1], ...sonVif(T(k), R, N)]), [n2(F - .1), 'whoosh', .8, 1], [n2(F + .1), 'pop', .8, 1]];
  html(nom, `Vrai ou faux · ${nom}`, D, 1.1, sons, j, `${VIF}${css}${decor(i + 3, mat !== 'Maths', j)}${logo(j)}${accrocheVF}${phrases.map(vue).join('\n')}<p class="a in" style="top:640px"><span style="animation:up .3s ${n2(F + .05)}s both">Alors,</span><span style="animation:up .3s ${n2(F + .3)}s both"><em>3 sur 3&nbsp;?</em></span><span style="animation:up .3s ${n2(F + 1.5)}s both;font-size:64px;letter-spacing:-.02em;margin-top:44px;white-space:nowrap">Ton score en commentaire.</span></p>`, '', [['../audio/voix-vrai-ou-faux.mp3', .06], ...phrases.map((m, k) => [`../audio/voix-reponse-${m[1] ? 'vrai' : 'faux'}.mp3`, n2(T(k) + R + .2)]), ['../audio/voix-fin-a.mp3', n2(F + .3)]]);
});
fs.writeFileSync(path.join(__dirname, '../lancement/flash.json'), JSON.stringify(liste, null, 1));
console.log(liste.length, 'vidéos');
