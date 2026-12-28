// Personnages « tout ronds » Stud+ (ombres, reflets, mains) et décor de classe. Repère d'un personnage : 260 × 340.
const N = '#33222b'; let id = 0;
const o = (w = 5) => `stroke="${N}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const f = (d, c, w = 5) => `<path d="${d}" fill="${c}" ${o(w)}/>`;
const l = (d, w = 5, c = N) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// Forme avec ombre et reflet découpés à l'intérieur, contour par-dessus.
const vol = (d, c, dedans, w = 5) => { const k = 'c' + id++; return `<clipPath id="${k}"><path d="${d}"/></clipPath><path d="${d}" fill="${c}"/><g clip-path="url(#${k})">${dedans}</g><path d="${d}" fill="none" ${o(w)}/>`; };
const OMB = 'fill="#5a2340" opacity=".16"', REF = 'fill="#fff" opacity=".3"';
const TETE = 'M130 28C192 28 230 66 230 122C230 176 190 208 130 208S30 176 30 122C30 66 68 28 130 28Z';
const ref = `<path d="M62 62Q92 34 132 34" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".32"/>`;
const CH = {
  court: ['', 'M26 122C20 58 66 14 132 14S242 58 234 122C222 116 214 98 210 84C178 92 150 84 134 70C118 90 74 100 52 92C46 104 40 118 26 122Z'],
  long: ['M14 124C10 50 60 8 130 8S250 50 246 124V236Q246 258 222 256H38Q14 258 14 236Z', 'M28 124C24 60 66 14 130 14S236 60 232 124C212 114 186 92 176 66C140 100 84 112 28 124Z'],
  chignon: ['M130-44C160-44 176-24 174 0S152 34 130 34S88 22 86 0S100-44 130-44Z', 'M28 122C24 58 66 14 130 14S236 58 232 122C220 88 180 68 130 68S40 88 28 122Z'],
  couettes: ['M34 104C6 92-22 112-20 148S6 208 28 196S50 150 48 124ZM226 104C254 92 282 112 280 148S254 208 232 196S210 150 212 124Z', 'M28 124C24 58 66 14 130 14S236 58 232 124C204 114 156 88 130 56C104 88 56 114 28 124Z'],
  boucles: ['', 'M36 132C10 130 2 96 24 82C10 56 36 28 60 36C66 6 106-2 124 14C146-6 186 2 194 32C222 26 246 56 232 82C256 96 250 130 224 132C222 112 214 100 200 96C184 100 174 92 168 82C152 92 134 90 126 80C112 92 92 92 84 82C76 96 62 100 56 98C44 104 38 116 36 132Z'],
  epis: ['', 'M28 122C18 88 30 62 44 48L36 20L72 30L84-4L116 18L142-14L160 18L198 0L200 36L236 38L222 62C236 80 238 104 232 122C222 114 214 100 210 86L188 96L172 76L146 94L126 74L100 96L80 78L58 98C46 104 38 114 28 122Z'],
};
const YE = {
  ferme: l('M76 132H104M156 132H184', 7),
  malin: `<ellipse cx="96" cy="132" rx="11" ry="12" fill="${N}"/><ellipse cx="176" cy="132" rx="11" ry="12" fill="${N}"/><circle cx="100" cy="128" r="4" fill="#fff"/><circle cx="180" cy="128" r="4" fill="#fff"/>${l('M70 104L110 118M190 104L150 118', 8)}`,
  pleure: l('M74 128Q90 144 106 128M154 128Q170 144 186 128', 7) + l('M70 106L104 96M190 106L156 96', 6),
  points: `<ellipse cx="90" cy="130" rx="12" ry="15" fill="${N}"/><ellipse cx="170" cy="130" rx="12" ry="15" fill="${N}"/><circle cx="94" cy="124" r="5" fill="#fff"/><circle cx="174" cy="124" r="5" fill="#fff"/>`,
  rire: l('M74 134Q90 112 106 134M154 134Q170 112 186 134', 7),
  ronds: `<circle cx="88" cy="126" r="23" fill="#fff" ${o()}/><circle cx="172" cy="126" r="23" fill="#fff" ${o()}/><circle cx="90" cy="128" r="9" fill="${N}"/><circle cx="170" cy="128" r="9" fill="${N}"/><circle cx="93" cy="124" r="3.5" fill="#fff"/><circle cx="173" cy="124" r="3.5" fill="#fff"/>`,
  etoiles: [88, 172].map((x) => `<path d="M${x} 104l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#ffc531" ${o(4)}/>`).join(''),
  doute: `<ellipse cx="98" cy="132" rx="11" ry="13" fill="${N}"/><ellipse cx="178" cy="132" rx="11" ry="13" fill="${N}"/><circle cx="102" cy="127" r="4" fill="#fff"/><circle cx="182" cy="127" r="4" fill="#fff"/><path d="M72 112L108 116M154 104Q172 92 192 104" fill="none" ${o(6)}/>`,
};
const BO = {
  vide: '', parle: `<ellipse cx="130" cy="172" rx="17" ry="12" fill="#a8323f" ${o()}/>`, parle2: `<ellipse cx="130" cy="174" rx="20" ry="20" fill="#a8323f" ${o()}/><ellipse cx="130" cy="186" rx="11" ry="6" fill="#f58b8f"/>`,
  non: vol('M96 196Q100 156 130 156T164 196Q130 176 96 196Z', '#a8323f', ''),
  moustO: `<ellipse cx="130" cy="188" rx="20" ry="15" fill="#a8323f" ${o()}/><path d="M130 152C112 138 88 144 76 164C98 176 118 172 130 162C142 172 162 176 184 164C172 144 148 138 130 152Z" fill="#e9e6ea" ${o()}/>`,
  sourire: l('M112 164Q130 182 148 164', 6),
  rire: vol('M100 158H160Q156 196 130 196T100 158Z', '#a8323f', '<ellipse cx="130" cy="196" rx="22" ry="14" fill="#f58b8f"/><rect x="104" y="156" width="52" height="9" fill="#fff"/>'),
  oh: `<ellipse cx="130" cy="176" rx="13" ry="17" fill="#a8323f" ${o()}/>`, plat: l('M114 172Q130 166 148 174', 6),
  moust: `${l('M116 184Q130 194 144 184', 5)}<path d="M130 158C112 144 88 150 76 170C98 182 118 178 130 168C142 178 162 182 184 170C172 150 148 144 130 158Z" fill="#e9e6ea" ${o()}/>`,
};
const bras = (d, c, mx, my, p) => `${l(d, 50)}${l(d, 40, c)}<circle cx="${mx}" cy="${my}" r="23" fill="${p}" ${o()}/>`;
const perso = ({ peau = '#ffe3cb', coif = 'court', chev = '#5a3524', haut = '#6fa8e8', col = 'capuche', yeux = 'points', bouche = 'sourire', plus = '', mains = '', chauve = false, yx = null, bx = null }) => {
  const [a, b] = CH[coif], corps = 'M48 344V270Q50 214 104 208H156Q210 214 212 270V344Z';
  const detail = { capuche: `${f('M84 212Q130 262 176 212Q172 238 130 246Q88 238 84 212Z', haut, 4)}<path d="M84 212Q130 262 176 212Q172 238 130 246Q88 238 84 212Z" ${OMB}/>${l('M114 242V282M146 242V278', 5, '#fff')}`, raye: '', col: `${f('M96 208L130 240L112 256L86 218Z', '#fff', 4)}${f('M164 208L130 240L148 256L174 218Z', '#fff', 4)}` }[col] || '';
  const ray = col === 'raye' ? [250, 290, 330].map((y) => `<rect x="40" y="${y}" width="180" height="17" fill="#fff" opacity=".75"/>`).join('') : '';
  return `<g>${a && !chauve ? vol(a, chev, `<path d="M-30 150H290V300H-30Z" ${OMB}/>`) : ''}${vol(corps, haut, `${ray}<path d="M160 200H230V350H176Q190 270 160 200Z" ${OMB}/><path d="M80 204Q130 250 180 204V228Q130 262 80 228Z" ${OMB}/>`)}${detail}
<circle cx="30" cy="134" r="17" fill="${peau}" ${o()}/><circle cx="230" cy="134" r="17" fill="${peau}" ${o()}/>${vol(TETE, peau, `<path d="M190 20Q216 150 90 204Q200 230 250 160V20Z" fill="#c4553f" opacity=".13"/><path d="M20 60H240V96Q130 122 20 104Z" fill="#8a3b2a" opacity="${chauve ? 0 : .14}"/>`)}${chauve ? l('M104 26Q124 2 150 20M118 26Q138 12 158 26', 5, '#a9a5ae') + f('M30 86Q6 96 12 142Q20 164 36 160Q30 120 44 92ZM230 86Q254 96 248 142Q240 164 224 160Q230 120 216 92Z', '#d5d2d9') + '<ellipse cx="96" cy="58" rx="26" ry="11" fill="#fff" opacity=".5" transform="rotate(-24 96 58)"/>' : vol(b, chev, ref)}
${yx || YE[yeux]}<ellipse cx="58" cy="160" rx="19" ry="12" fill="#ff7f86" opacity=".5"/><ellipse cx="202" cy="160" rx="19" ry="12" fill="#ff7f86" opacity=".5"/>${bx || BO[bouche]}${plus}${mains}</g>`;
};
const pose = (x, y, k, p) => `<g transform="translate(${x} ${y}) scale(${k})">${typeof p === 'string' ? p : perso(p)}</g>`;
module.exports = { N, o, f, l, vol, bras, perso, pose, OMB, REF, YE, BO };
