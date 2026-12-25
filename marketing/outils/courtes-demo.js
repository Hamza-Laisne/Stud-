// Astuces en démonstration : de gros chiffres qui bougent, une seule chose à la fois, puis « À toi ! » avec 5 secondes pour répondre.
// Chaque élément reçoit { decor, logo } et renvoie { D, cover, sfx, voix, corps, css }.
const v = (n, t) => [`../audio/voix-59-${n}.mp3`, t];
exports.DEMO = {
  ...require('./courtes-demo2').DEMO2,
  ...require('./courtes-demo3').DEMO3,
  ...require('./courtes-libre').LIBRE,
  '59-fois-onze': (fond, niv) => {
    const css = `.cap{top:600px;font:800 92px/1.05 var(--font-display);letter-spacing:-.035em;white-space:nowrap}
.ch{position:absolute;top:800px;width:240px;height:290px;background:#fff;border:7px solid var(--ink);border-radius:38px;box-shadow:11px 11px 0 var(--ink);display:grid;place-items:center;font:800 220px/1 var(--font-display);padding-bottom:26px}
.ch.jn{background:var(--yellow)}.trou{position:absolute;left:400px;top:800px;width:240px;height:290px;border:7px dashed #B9BBC6;border-radius:38px}
.fx{position:absolute;left:730px;top:845px;font:800 170px/1 var(--font-display);letter-spacing:-.05em;white-space:nowrap}
.sm{position:absolute;left:120px;top:1255px;font:800 170px/1 var(--font-display);letter-spacing:-.03em;white-space:nowrap}
.rs{top:1215px;font:800 124px/1 var(--font-display);letter-spacing:-.04em;white-space:nowrap}.nt{top:1400px;font:700 50px/1.25 var(--font-display);letter-spacing:-.01em}
@keyframes ga{from{transform:none}to{transform:translateX(-45px)}}@keyframes dr{from{transform:none}to{transform:translateX(240px)}}
.pt{font-size:84px}.fn{top:620px;font:800 180px/1.04 var(--font-display);letter-spacing:-.035em;text-wrap:balance}@keyframes deux{from{transform:translate(345px,400px) scale(.6)}to{transform:none}}@keyframes un{0%{transform:translate(470px,400px) scale(.6)}70%{transform:translate(0,0) scale(.6)}100%{transform:scale(.6)}}
@keyframes monte{0%{transform:translate(290px,400px)}100%{transform:none}}`;
    const montre = (a, t, c, b = .3) => `animation:up ${b}s ${a}s both${t ? `,out .15s ${t}s forwards` : ''}${c ? ',' + c : ''}`;
    // o : apparition ; s : les chiffres s'écartent ; f : disparition
    const chiffres = (x, y, o, s, f) => `<div style="${f ? `animation:out .15s ${f}s forwards` : ''}"><div class="trou" style="animation:up .3s ${s + .5}s both"></div>
<div style="animation:up .3s ${o}s both"><div class="ch" style="left:165px;animation:ga .6s ${s}s cubic-bezier(.3,1.3,.5,1) both">${x}</div><div class="ch" style="left:440px;animation:dr .6s ${s}s cubic-bezier(.3,1.3,.5,1) both">${y}</div><span class="fx" style="animation:out .15s ${s - .1}s forwards">×&nbsp;11</span></div>`;
    // La voix est une seule prise, coupée en 5 pour laisser le temps de lire. X : le cas où la somme dépasse 9 ; Z : « À toi ! » ; R : la réponse
    const X = 13.8, Z = X + 13.7, R = Z + 7.8, p2 = (x) => +x.toFixed(2);
    const corps = `${fond}${niv}
<p class="a ph" style="animation:out .15s 2.85s forwards">Astuce pour multiplier par 11 <em>de&nbsp;tête.</em></p>
<p class="a cap" style="${montre(3.05, 5)}">Exemple&nbsp;: 23 × 11</p>
<p class="a cap" style="${montre(5.15, 7.05)}">1. On écarte 2 et 3</p>
<p class="a cap" style="${montre(7.2, 9.7)}">2. On additionne</p>
<p class="a cap pt" style="${montre(9.85, 11.35)}">3. On met le 5 au milieu</p>
<p class="a cap" style="${montre(11.5, X - .15)}">Et voilà&nbsp;!</p>
${chiffres(2, 3, 3.05, 5.4, X - .15)}
<div style="animation:pop .4s 9.25s both"><div class="ch jn" style="left:400px;animation:monte .8s 10.2s cubic-bezier(.4,0,.2,1) both">5</div></div></div>
<div style="animation:out .15s 10.1s forwards"><span class="sm" style="animation:up .3s 8.2s both">2 + 3</span><span class="sm" style="left:530px;animation:up .3s 9.05s both">=</span></div>
<p class="a rs" style="${montre(11.5, X - .15, '', .35)}">23 × 11 = <em>253</em></p>
<p class="a nt" style="${montre(11.9, X - .15)}">On vérifie&nbsp;: 230 + 23 = 253</p>
<p class="a cap" style="${montre(X, X + 1.5)}">Et si ça dépasse 9&nbsp;?</p>
<p class="a cap" style="${montre(X + 1.65, X + 3.65)}">Exemple&nbsp;: 57 × 11</p>
<p class="a cap" style="${montre(X + 3.8, X + 5.55)}">On additionne</p>
<p class="a cap pt" style="${montre(X + 5.7, X + 7)}">On écrit le 2 au milieu</p>
<p class="a cap" style="${montre(X + 7.15, X + 8.2)}">On retient 1</p>
<p class="a cap" style="${montre(X + 8.35, X + 10)}">On l’ajoute au 5</p>
<p class="a cap" style="${montre(X + 10.15, Z - .15)}">5 + 1 = 6</p>
${chiffres(5, 7, X + .1, X + 3.7, Z - .15)}
<div class="ch jn" style="left:120px;animation:pop .4s ${X + 10.15}s both">6</div>
<div style="animation:pop .4s ${X + 5}s both"><div class="ch jn" style="left:400px;animation:deux .8s ${X + 5.9}s cubic-bezier(.4,0,.2,1) both">2</div></div>
<div style="animation:out .15s ${X + 10.1}s forwards"><div style="animation:pop .4s ${X + 5}s both"><div class="ch jn" style="left:120px;animation:un .9s ${X + 8.9}s cubic-bezier(.4,0,.2,1) both">1</div></div></div></div>
<div style="animation:out .15s ${X + 5.8}s forwards"><span class="sm" style="animation:up .3s ${X + 3.9}s both">5 + 7</span><span class="sm" style="left:505px;animation:up .3s ${X + 4.8}s both">=</span></div>
<p class="a rs" style="${montre(X + 11, Z - .15, '', .35)}">57 × 11 = <em>627</em></p>
<p class="a nt" style="${montre(X + 11.6, Z - .15)}">On vérifie&nbsp;: 570 + 57 = 627</p>
<p class="a cap" style="${montre(Z, R - .1)}"><em>À toi&nbsp;!</em>&ensp;45 × 11&nbsp;?</p>
<p class="a cap" style="${montre(R, R + 2.95)}">4 + 5 = 9</p>
${chiffres(4, 5, Z, R, R + 2.95)}<div class="ch jn" style="left:400px;animation:pop .4s ${R + .7}s both">9</div></div>
<div class="t" style="top:1260px;animation:up .3s ${Z + .6}s both,out .15s ${R - .1}s forwards"><i style="animation:bar 5s ${R - 5}s linear forwards"></i></div>
<p class="a rs" style="${montre(R + 1, R + 2.95, '', .35)}">45 × 11 = <em>495</em></p>
<p class="a fn" style="${montre(R + 3.1, R + 5.3, '', .35)}">Tu sais multiplier <em>par&nbsp;11&nbsp;!</em></p>
<p class="a cap" style="animation:up .35s ${R + 5.45}s both">Un dernier pour la route</p>
<p class="a fn" style="top:790px;font-size:250px;white-space:nowrap;animation:pop .4s ${R + 7.8}s both">68 × 11&nbsp;?</p>
<p class="a cap" style="top:1150px;font-size:76px;animation:up .35s ${R + 9.35}s both"><em>Réponds en commentaire</em></p>`;
    return { D: p2(R + 11.8), cover: .5, css, corps: corps.replace(/(\d+\.\d{3,})s/g, (_, x) => p2(+x) + 's'),
      voix: [v('exemple', .2), v('depasse', X + .06), v('a-toi', Z + .1), v('reponse', R + .1), v('fin', R + 3.1)].map(([c, t]) => [c, p2(t)]),
      sfx: [[2.95, 'whoosh', .6, 1.2], [5.4, 'whoosh', .7, 1], [8.2, 'pop', .7, 1], [9.25, 'pop', .8, 1.2], [10.2, 'whoosh', .7, 1.2], [11.4, 'ding', .7, 1], [X - .1, 'whoosh', .7, 1.1], [X + 3.7, 'whoosh', .7, 1], [X + 5, 'pop', .8, 1.2], [X + 5.9, 'whoosh', .7, 1.2], [X + 7.15, 'pop', .6, 1], [X + 8.9, 'whoosh', .6, 1.3], [X + 10.15, 'pop', .8, 1.3], [X + 10.95, 'ding', .7, 1], [Z - .1, 'whoosh', .7, 1.1], ...[0, 1, 2, 3, 4].map((k) => [R - 5 + k, 'tick', k === 4 ? 1.3 : 1, k === 4 ? 1.35 : 1]), [R, 'whoosh', .7, 1.2], [R + .7, 'pop', .8, 1.2], [R + 1, 'ding', .8, 1], [R + 3, 'whoosh', .7, 1.1], [R + 5.35, 'whoosh', .7, 1.2], [R + 7.8, 'pop', .8, 1.2], [R + 9.3, 'pop', .6, 1]].map(([t, ...x]) => [p2(t), ...x]) };
  },
};
