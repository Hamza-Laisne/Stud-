// Vidéos « flash » : 3 questions, la première visible dès la première image (29 s) ; et « Où est l'erreur ? » (13 s).
// node marketing/outils/generer-flash.js, puis CRF=23 node marketing/outils/exporter-videos.js 'flash-|erreur-'
const fs = require('fs'), path = require('path');
const { decor, logo, corpsQcm, sonDuel, html, nu, n2, ins } = require('./generer-videos-courtes');
const { FLASH, ERREURS } = require('./flash-questions');
const HTM = { '6e': '6<sup>e</sup>', '5e': '5<sup>e</sup>', '4e': '4<sup>e</sup>', '3e': '3<sup>e</sup>', '2nde': '2<sup>nde</sup>', '1re': '1<sup>re</sup>', Terminale: 'Terminale' };
const PERM = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0], [1, 0, 2]]; // place de la bonne réponse aux trois questions
const voix = (k, t) => [`../audio/voix-reponse-${'abc'[k]}.mp3`, n2(t)];
const rang = {}, liste = [];
FLASH.forEach(([niv, qs], i) => {
  const maths = qs[0][0] === 'Maths', cle = (maths ? 'maths-' : 'pc-') + niv.toLowerCase(), v = rang[cle] = (rang[cle] || 0) + 1, nom = `flash-${cle}-${v}`;
  const j = i % 2 === 0, R = 5.6, Q = 9.1, F = n2(3 * Q), D = n2(F + 3.8);
  const L = qs.map(([mat, q, [bon, x, y], tit, ex, exe], k) => { const ok = PERM[(i * 5 + (i / 6 | 0)) % 6][k], ch = [x, y]; ch.splice(ok, 0, bon); return ['', mat, HTM[niv], q, ch, ok, tit, ex, exe]; });
  const pts = (k) => `<div class="pts">${[0, 1, 2].map((x) => `<i class="${x === k ? 'ici' : x < k ? 'fait' : ''}">${x + 1}</i>`).join('')}</div>`;
  const sons = [...L.flatMap((_, k) => [...(k ? [[n2(k * Q - .1), 'whoosh', .7, 1]] : []), ...sonDuel(k * Q, R)]), [n2(F - .1), 'whoosh', .8, 1], [n2(F + .1), 'pop', .8, 1]];
  html(nom, `Flash · ${nom}`, D, .5, sons, j, `${decor(i, !maths, j)}${logo(j)}
${L.map((l, k) => `<section style="animation:${k ? `inn .2s ${n2(k * Q)}s both,` : ''}out .15s ${n2((k + 1) * Q - .15)}s forwards">${pts(k)}${corpsQcm(l, k * Q, R)}</section>`).join('\n')}
<p class="a in" style="top:640px"><span style="animation:up .3s ${n2(F + .05)}s both">Alors,</span><span style="animation:up .3s ${n2(F + .3)}s both"><em>3 sur 3&nbsp;?</em></span><span style="animation:up .3s ${n2(F + 1.5)}s both;font-size:64px;letter-spacing:-.02em;margin-top:44px;white-space:nowrap">Ton score en commentaire.</span></p>`, '',
  [...L.map((l, k) => voix(l[5], k * Q + R + .3)), ['../audio/voix-fin-a.mp3', n2(F + .3)]]);
  liste.push({ id: nom, type: 'flash', niv, mat: maths ? 'maths' : 'pc', questions: L.map((l) => `${nu(l[3])}`) });
});
const cssE = `<style>@keyframes err{to{background:#FF8A7E}}.en{position:absolute;left:80px;top:712px;width:880px;font:700 58px/1.1 var(--font-body);letter-spacing:-.02em;white-space:nowrap}.er .dch{min-height:140px;padding:12px 34px;font-size:84px}</style>
<script>addEventListener('DOMContentLoaded',()=>document.fonts.ready.then(()=>{const e=document.querySelector('.en');let p=58;while(e.scrollWidth>880&&p>34)e.style.fontSize=(p-=2)+'px'}))</script>`;
ERREURS.forEach(([niv, mat, enonce, li, ko, tit, ex, exe], i) => {
  const nom = `erreur-${String(i + 1).padStart(2, '0')}`, j = i % 2 === 1, R = 7.6, D = 13.6;
  const corps = `${cssE}<span class="niv">${mat} · ${HTM[niv]}</span><p class="a qd" style="top:585px">Où est l’erreur&nbsp;?</p><p class="en">${ins(enonce)}</p>
<div class="a duel trois er" style="top:810px">${li.map((t, k) => `<div class="dch" style="animation:${k === ko ? 'err' : 'mal'} .35s ${R}s both"><i>${'ABC'[k]}</i><span>${ins(t)}</span></div>`).join('')}</div>
<div class="t" style="top:1345px;animation:out .15s ${n2(R - .15)}s forwards"><i style="animation:bar 7s .6s linear forwards"></i></div>
<div class="a car cd" style="top:1330px;animation:up .4s ${n2(R + .7)}s both"><b>${ins(tit)}</b><p>${ins(ex)}</p><p>${ins(exe)}</p></div>`;
  html(nom, `Où est l'erreur · ${nom}`, D, .5, sonDuel(0, R).filter((x) => x[1] !== 'tick' || x[0] > 2), j, `${decor(i + 2, mat !== 'Maths', j)}${logo(j)}${corps}`, '', [voix(ko, R + .3)]);
  liste.push({ id: nom, type: 'erreur', niv, mat: mat === 'Maths' ? 'maths' : 'pc', questions: [nu(enonce)] });
});
fs.writeFileSync(path.join(__dirname, '../lancement/flash.json'), JSON.stringify(liste, null, 1));
console.log(liste.length, 'vidéos');
