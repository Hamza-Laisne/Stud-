// Personnages « tout ronds » Stud+ et décor de classe. Repère d'un personnage : 240 × 320.
const N = '#2a2230';
const o = (w = 5) => `stroke="${N}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const CAP = (c) => `<path d="M31 104A89 89 0 0 1 209 104Q192 70 150 62Q120 78 84 66Q48 74 31 104Z" fill="${c}" ${o()}/>`;
const COIF = {
  court: (c) => ['', CAP(c)],
  long: (c) => [`<path d="M22 108A98 98 0 0 1 218 108V214Q218 232 198 230H42Q22 232 22 214Z" fill="${c}" ${o()}/>`, `<path d="M31 108A89 89 0 0 1 209 108Q176 92 160 58Q110 92 31 108Z" fill="${c}" ${o()}/>`],
  chignon: (c) => [`<circle cx="120" cy="6" r="30" fill="${c}" ${o()}/>`, `<path d="M31 106A89 89 0 0 1 209 106Q180 66 120 64Q60 66 31 106Z" fill="${c}" ${o()}/>`],
  couettes: (c) => [`<ellipse cx="18" cy="128" rx="27" ry="42" fill="${c}" ${o()}/><ellipse cx="222" cy="128" rx="27" ry="42" fill="${c}" ${o()}/>`, `<path d="M31 106A89 89 0 0 1 209 106Q168 88 120 52Q72 88 31 106Z" fill="${c}" ${o()}/>`],
  boucles: (c) => { const p = [[36, 84], [50, 50], [82, 24], [120, 14], [158, 24], [190, 50], [204, 84]]; return ['', p.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="29" fill="${c}" ${o()}/>`).join('') + `<path d="M40 88Q46 40 120 26Q194 40 200 88Q176 62 120 62Q64 62 40 88Z" fill="${c}"/>`]; },
  epis: (c) => ['', `<path d="M31 104Q24 62 44 40L62 48L72 14L100 34L122 2L142 32L172 12L180 46L204 42Q216 70 209 104Q190 72 156 74L138 62L118 78L94 64L78 80Q48 78 31 104Z" fill="${c}" ${o()}/>`],
  prof: (c) => [`<ellipse cx="34" cy="106" rx="20" ry="34" fill="${c}" ${o()}/><ellipse cx="206" cy="106" rx="20" ry="34" fill="${c}" ${o()}/>`, `<path d="M96 26Q118 4 146 22" fill="none" ${o(6)}/>`],
};
const YEUX = { points: `<circle cx="86" cy="116" r="7" fill="${N}"/><circle cx="154" cy="116" r="7" fill="${N}"/>`, rire: `<path d="M74 118Q86 102 98 118M142 118Q154 102 166 118" fill="none" ${o(6)}/>`, ronds: `<circle cx="86" cy="112" r="17" fill="#fff" ${o(4)}/><circle cx="154" cy="112" r="17" fill="#fff" ${o(4)}/><circle cx="86" cy="112" r="6" fill="${N}"/><circle cx="154" cy="112" r="6" fill="${N}"/>`, doute: `<circle cx="86" cy="118" r="7" fill="${N}"/><circle cx="154" cy="118" r="7" fill="${N}"/><path d="M70 98L100 102M140 94L170 88" fill="none" ${o(5)}/>` };
const BOU = { sourire: `<path d="M106 142Q120 156 134 142" fill="none" ${o(5)}/>`, rire: `<path d="M98 138H142Q138 168 120 168T98 138Z" fill="#b8323a" ${o(5)}/>`, oh: `<ellipse cx="120" cy="150" rx="10" ry="13" fill="#b8323a" ${o(5)}/>`, plat: `<path d="M106 148H134" fill="none" ${o(5)}/>`, moust: `<path d="M120 138Q100 128 84 144Q102 156 120 146Q138 156 156 144Q140 128 120 138Z" fill="#8d8a92" ${o(4)}/>` };
const perso = ({ peau = '#fbe3cd', coif = 'court', chev = '#5a3524', haut = '#7fb2e5', yeux = 'points', bouche = 'sourire', plus = '', dev = '' }) => { const [a, b] = COIF[coif](chev); return `<g>${a}<path d="M62 318V236Q62 196 104 194H136Q178 196 178 236V318Z" fill="${haut}" ${o()}/><path d="M84 318V262M156 318V262" fill="none" ${o(4)}/>${dev}<circle cx="120" cy="106" r="90" fill="${peau}" ${o()}/>${b}${YEUX[yeux]}<ellipse cx="62" cy="140" rx="15" ry="10" fill="#f58f8f" opacity=".6"/><ellipse cx="178" cy="140" rx="15" ry="10" fill="#f58f8f" opacity=".6"/>${BOU[bouche]}${plus}</g>`; };
const pose = (x, y, k, p) => `<g transform="translate(${x} ${y}) scale(${k})">${typeof p === 'string' ? p : perso(p)}</g>`;
module.exports = { N, o, perso, pose };
