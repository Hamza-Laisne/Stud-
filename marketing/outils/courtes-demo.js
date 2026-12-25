// Astuces en démonstration : de gros chiffres qui bougent, une seule chose à la fois, puis « À toi ! » avec 5 secondes pour répondre.
// Chaque élément reçoit { decor, logo } et renvoie { D, cover, sfx, voix, corps, css }.
const v = (n, t) => [`../audio/voix-59-${n}.mp3`, t];
exports.DEMO = {
  '59-fois-onze': (fond, niv) => {
    const css = `.cap{top:600px;font:800 92px/1.05 var(--font-display);letter-spacing:-.035em;white-space:nowrap}
.ch{position:absolute;top:800px;width:240px;height:290px;background:#fff;border:7px solid var(--ink);border-radius:38px;box-shadow:11px 11px 0 var(--ink);display:grid;place-items:center;font:800 220px/1 var(--font-display);padding-bottom:26px}
.ch.jn{background:var(--yellow)}.trou{position:absolute;left:400px;top:800px;width:240px;height:290px;border:7px dashed #B9BBC6;border-radius:38px}
.fx{position:absolute;left:730px;top:845px;font:800 170px/1 var(--font-display);letter-spacing:-.05em;white-space:nowrap}
.sm{position:absolute;left:120px;top:1255px;font:800 170px/1 var(--font-display);letter-spacing:-.03em;white-space:nowrap}
.rs{top:1215px;font:800 124px/1 var(--font-display);letter-spacing:-.04em;white-space:nowrap}.nt{top:1400px;font:700 50px/1.25 var(--font-display);letter-spacing:-.01em}
@keyframes ga{from{transform:none}to{transform:translateX(-45px)}}@keyframes dr{from{transform:none}to{transform:translateX(240px)}}
@keyframes monte{0%{transform:translate(290px,400px)}100%{transform:none}}`;
    const montre = (a, t, c, b = .3) => `animation:up ${b}s ${a}s both${t ? `,out .15s ${t}s forwards` : ''}${c ? ',' + c : ''}`;
    // o : apparition ; s : les chiffres s'écartent ; f : disparition
    const chiffres = (x, y, o, s, f) => `<div style="${f ? `animation:out .15s ${f}s forwards` : ''}"><div class="trou" style="animation:up .3s ${s + .5}s both"></div>
<div style="animation:up .3s ${o}s both"><div class="ch" style="left:165px;animation:ga .6s ${s}s cubic-bezier(.3,1.3,.5,1) both">${x}</div><div class="ch" style="left:440px;animation:dr .6s ${s}s cubic-bezier(.3,1.3,.5,1) both">${y}</div><span class="fx" style="animation:out .15s ${s - .1}s forwards">×&nbsp;11</span></div>`;
    const Z = 18.9, R = 26; // Z : « À toi ! » ; R : la réponse
    const corps = `${fond}${niv}
<p class="a ph" style="animation:out .15s 2.45s forwards">Multiplier par 11, <em>de&nbsp;tête.</em></p>
<p class="a cap" style="${montre(2.7, 5.35)}">Exemple&nbsp;: 23 × 11</p>
<p class="a cap" style="${montre(5.5, 8.65)}">1. On écarte 2 et 3</p>
<p class="a cap" style="${montre(8.8, 12.85)}">2. On additionne</p>
<p class="a cap" style="${montre(13, 15.25)}">3. On place au milieu</p>
<p class="a cap" style="${montre(15.4, Z - .15)}">Et voilà&nbsp;!</p>
${chiffres(2, 3, 2.7, 6.3, Z - .15)}
<div style="animation:pop .4s 11.65s both"><div class="ch jn" style="left:400px;animation:monte .8s 14s cubic-bezier(.4,0,.2,1) both">5</div></div></div>
<div style="animation:out .15s 13.9s forwards"><span class="sm" style="animation:up .3s 9.6s both">2 + 3</span><span class="sm" style="left:530px;animation:up .3s 11.4s both">=</span></div>
<p class="a rs" style="${montre(15.4, Z - .15, '', .35)}">23 × 11 = <em>253</em></p>
<p class="a nt" style="${montre(16.6, Z - .15)}">On vérifie&nbsp;: 230 + 23 = 253</p>
<p class="a cap" style="${montre(Z, R - .1)}"><em>À toi&nbsp;!</em>&ensp;45 × 11&nbsp;?</p>
<p class="a cap" style="${montre(R)}">4 + 5 = 9</p>
${chiffres(4, 5, Z, R, 0)}<div class="ch jn" style="left:400px;animation:pop .4s ${R + .9}s both">9</div></div>
<div class="t" style="top:1260px;animation:up .3s ${Z + .6}s both,out .15s ${R - .1}s forwards"><i style="animation:bar 5s ${R - 5}s linear forwards"></i></div>
<p class="a rs" style="animation:up .35s ${R + 1.3}s both">45 × 11 = <em>495</em></p>
<p class="a nt" style="animation:up .35s ${R + 2}s both">Ça marche tant que la somme ne dépasse pas 9.</p>`;
    return { D: 30.6, cover: .5, css, corps,
      voix: [v('titre', .2), v('exemple', 2.8), v('un', 5.5), v('deux', 8.8), v('cinq', 10.6), v('trois', 13), v('resultat', 15.4), v('a-toi', Z + .5)],
      sfx: [[2.6, 'whoosh', .7, 1.2], [6.3, 'whoosh', .8, 1], [9.6, 'pop', .8, 1], [11.65, 'pop', .9, 1.2], [14, 'whoosh', .8, 1.2], [15.3, 'ding', .8, 1], [Z - .1, 'whoosh', .8, 1.1], ...[0, 1, 2, 3, 4].map((k) => [R - 5 + k, 'tick', k === 4 ? 1.3 : 1, k === 4 ? 1.35 : 1]), [R, 'whoosh', .8, 1.2], [R + .9, 'ding', 1, 1]] };
  },
};
