// Vidéos « flash » : 3 questions, la première visible dès la première image (29 s) ; et « Où est l'erreur ? » (13 s).
// node marketing/outils/generer-flash.js, puis CRF=23 node marketing/outils/exporter-videos.js 'flash-|erreur-'
const fs = require('fs'), path = require('path');
const { decor, logo, corpsQcm, html, nu, n2, ins } = require('./generer-videos-courtes');
const { FLASH, ERREURS } = require('./flash-questions');
const HTM = { '6e': '6<sup>e</sup>', '5e': '5<sup>e</sup>', '4e': '4<sup>e</sup>', '3e': '3<sup>e</sup>', '2nde': '2<sup>nde</sup>', '1re': '1<sup>re</sup>', Terminale: 'Terminale' };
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
const INTRO = { '6e': '6e', '5e': '5e', '4e': '4e', '3e': '3e', '2nde': '2nde', '1re': '1re', Terminale: 'tle' };
const rang = {}, liste = [];
FLASH.forEach(([niv, qs], i) => {
  const maths = qs[0][0] === 'Maths', cle = (maths ? 'maths-' : 'pc-') + niv.toLowerCase(), v = rang[cle] = (rang[cle] || 0) + 1, nom = `flash-${cle}-${v}`;
  const j = i % 2 === 0, R = 5.6, Q = 9.1, F = n2(3 * Q), D = n2(F + 3.8);
  const L = qs.map(([mat, q, [bon, x, y], tit, ex, exe], k) => { const ok = PERM[(i * 5 + (i / 6 | 0)) % 6][k], ch = [x, y]; ch.splice(ok, 0, bon); return ['', mat, HTM[niv], q, ch, ok, tit, ex, exe]; });
  const pts = (k) => `<div class="pts">${[0, 1, 2].map((x) => `<i class="${x === k ? 'ici' : x < k ? 'fait' : ''}">${x + 1}</i>`).join('')}</div>`;
  const sons = [...L.flatMap((_, k) => [...(k ? [[n2(k * Q - .1), 'whoosh', .7, 1]] : []), ...sonVif(k * Q, R, 5)]), [n2(F - .1), 'whoosh', .8, 1], [n2(F + .1), 'pop', .8, 1]];
  html(nom, `Flash · ${nom}`, D, 1, sons, j, `${VIF}${decor(i, !maths, j)}${logo(j)}
${L.map((l, k) => `<section style="animation:${k ? `inn .2s ${n2(k * Q)}s both,` : ''}out .15s ${n2((k + 1) * Q - .15)}s forwards">${pts(k)}${vif(corpsQcm(l, k * Q, R), k * Q, R, 5, 1370, { k: 0 })}</section>`).join('\n')}
<p class="a in" style="top:640px"><span style="animation:up .3s ${n2(F + .05)}s both">Alors,</span><span style="animation:up .3s ${n2(F + .3)}s both"><em>3 sur 3&nbsp;?</em></span><span style="animation:up .3s ${n2(F + 1.5)}s both;font-size:64px;letter-spacing:-.02em;margin-top:44px;white-space:nowrap">Ton score en commentaire.</span></p>`, '',
  [[`../audio/voix-intro-${INTRO[niv]}.mp3`, .1], ...L.map((l, k) => voix(l[5], k * Q + R + .3)), ['../audio/voix-fin-a.mp3', n2(F + .3)]]);
  liste.push({ id: nom, type: 'flash', niv, mat: maths ? 'maths' : 'pc', questions: L.map((l) => `${nu(l[3])}`) });
});
const cssE = `<style>@keyframes err{to{background:#FF8A7E}}.en{position:absolute;left:80px;top:712px;width:880px;font:700 58px/1.1 var(--font-body);letter-spacing:-.02em;white-space:nowrap}.er .dch{min-height:140px;padding:12px 34px;font-size:84px}</style>
<script>addEventListener('DOMContentLoaded',()=>document.fonts.ready.then(()=>{const e=document.querySelector('.en');let p=58;while(e.scrollWidth>880&&p>34)e.style.fontSize=(p-=2)+'px'}))</script>`;
ERREURS.forEach(([niv, mat, enonce, li, ko, tit, ex, exe], i) => {
  const nom = `erreur-${String(i + 1).padStart(2, '0')}`, j = i % 2 === 1, R = 7.6, D = 13.6;
  const corps = `${VIF}${cssE}` + vif(`<span class="niv">${mat} · ${HTM[niv]}</span><p class="a qd" style="top:585px">Où est l’erreur&nbsp;?</p><p class="en">${ins(enonce)}</p>
<div class="a duel trois er" style="top:810px">${li.map((t, k) => `<div class="dch" style="animation:${k === ko ? 'err' : 'mal'} .35s ${R}s both"><i>${'ABC'[k]}</i><span>${ins(t)}</span></div>`).join('')}</div>
<div class="t" style="top:1345px;animation:out .15s ${n2(R - .15)}s forwards"><i style="animation:bar 7s .6s linear forwards"></i></div>
<div class="a car cd" style="top:1330px;animation:up .4s ${n2(R + .7)}s both"><b>${ins(tit)}</b><p>${ins(ex)}</p><p>${ins(exe)}</p></div>`, 0, R, 7, 1410, { k: 0 });
  html(nom, `Où est l'erreur · ${nom}`, D, 1, sonVif(0, R, 7), j, `${decor(i + 2, mat !== 'Maths', j)}${logo(j)}${corps}`, '', [voix(ko, R + .3)]);
  liste.push({ id: nom, type: 'erreur', niv, mat: mat === 'Maths' ? 'maths' : 'pc', questions: [nu(enonce)] });
});
fs.writeFileSync(path.join(__dirname, '../lancement/flash.json'), JSON.stringify(liste, null, 1));
console.log(liste.length, 'vidéos');
