// «Комната, которая сжимается» — челлендж-шортс. render(t) из common/lib.js
T_END = le(14) + 1.6;
KEY = [
  [/^(пятьсот|миллионов|рублей|награда|вдвое|твои)/i, '#7fe08a'],
  [/^(тридцать|тридцатый|седьмой|двенадцатый|пятнадцатый|двадцатый|двадцать|девятый|дней|день|три|десять|метров|метра|два)/i, P.amber],
  [/^(меньше|стены|кнопку|кнопка|горит|потолок|скрипят|тяжело|нажал|нажимаешь|плеч)/i, P.red],
  [/^(матрас|воду|книгу|экран|дверь|предмета)/i, P.cyan]
];
const G = '#7fe08a', CREAM = '#efe2c4';
// ── герой: парень в оранжевой худи
function hero(p = {}) {
  const q = Object.assign({ armL: [8, -4], armR: [-8, 4], legL: 0, legR: 0, legL2: 0, legR2: 0, head: 0, eyes: 'open', look: 0, mouth: 'line', back: false, sweat: 0 }, p);
  const HO = '#c8643a', HD = '#a24f2c', JE = '#2b4a78', JD = '#223c62';
  const shoe = (x, y) => `<rect x="${x - 18}" y="${y - 6}" width="40" height="16" rx="7" fill="#e8e8ea"/>`;
  let s = '';
  s += limb(-17, -176, 86, 82, q.legL, q.legL2, 30, JE, shoe);
  s += limb(17, -176, 86, 82, q.legR, q.legR2, 30, JD, shoe);
  s += `<path d="M-52,-318 Q0,-330 52,-318 L50,-166 Q0,-158 -50,-166 Z" fill="${HO}"/>`;
  if (!q.back) s += `<path d="M-30,-324 Q0,-300 30,-324 Q20,-306 0,-304 Q-20,-306 -30,-324Z" fill="${HD}"/><rect x="-34" y="-222" width="68" height="40" rx="10" fill="${HD}"/>`;
  s += limb(-54, -310, 76, 70, q.armL[0], q.armL[1], 25, HO, hand(P.skin));
  s += limb(54, -310, 76, 70, q.armR[0], q.armR[1], 25, HD, hand(P.skin));
  s += `<rect x="-10" y="-346" width="20" height="28" fill="${P.skinSh}"/><g transform="rotate(${q.head} 0 -340)">`;
  s += `<ellipse cx="-36" cy="-376" rx="7" ry="10" fill="${P.skinSh}"/><ellipse cx="36" cy="-376" rx="7" ry="10" fill="${P.skinSh}"/>`;
  if (q.back) s += `<ellipse cx="0" cy="-382" rx="37" ry="42" fill="#3a2418"/>`;
  else {
    s += `<ellipse cx="0" cy="-378" rx="36" ry="42" fill="${P.skin}"/>
      <path d="M-38,-384 Q-40,-428 0,-428 Q40,-428 38,-384 Q30,-406 14,-404 Q20,-414 4,-412 Q-14,-404 -24,-410 Q-30,-400 -38,-384Z" fill="#3a2418"/>
      ${eyes(-14, 14, -378, q.eyes, q.look, 7)}
      ${q.mouth === 'o' ? `<ellipse cx="0" cy="-350" rx="7" ry="8" fill="#5a2a22"/>` : q.mouth === 'smile' ? `<path d="M-14,-354 Q0,-340 14,-354" stroke="#5a2a22" stroke-width="4" fill="none" stroke-linecap="round"/>` : q.mouth === 'sad' ? `<path d="M-10,-346 Q0,-354 10,-346" stroke="#5a2a22" stroke-width="4" fill="none" stroke-linecap="round"/>` : `<path d="M-8,-350 L8,-350" stroke="#5a2a22" stroke-width="4" stroke-linecap="round"/>`}
      <circle cx="-24" cy="-362" r="7" fill="#d07a6a" opacity=".35"/><circle cx="24" cy="-362" r="7" fill="#d07a6a" opacity=".35"/>`;
    if (q.sweat) s += `<path d="M30,-400 q6,12 0,18 q-6,-6 0,-18Z" fill="${P.cyan}" opacity="${q.sweat}"/><path d="M-34,-392 q5,10 0,15 q-5,-5 0,-15Z" fill="${P.cyan}" opacity="${q.sweat}"/>`;
  }
  return s + `</g>`;
}
// ── сжимающаяся комната: W — ширина (1…0.25), Hc — высота потолка (1…0.7)
const YB = Hc => 1000 + 0.45 * 620 * Hc;          // низ задней стены
function wallX(W, Hc, y, side) { const bw = 520 * W, fw = 1300 * W, yb = YB(Hc); return 540 + side * lerp(bw / 2, fw / 2, clamp((y - yb) / (2000 - yb))); }
function room(t, o = {}) {
  const q = Object.assign({ W: 1, Hc: 1, screen: '', button: 0, door: 0, lamp: 1, night: 0, hatch: 0, food: 0 }, o);
  const bw = 520 * q.W, bh = 620 * q.Hc, fw = 1300 * q.W, bx0 = 540 - bw / 2, bx1 = 540 + bw / 2, by0 = 1000 - 0.55 * bh, by1 = YB(q.Hc), fy0 = 1000 - 1150 * q.Hc;
  let s = `<rect width="1080" height="1920" fill="#16171c"/>`;
  for (let i = 0; i < 40; i++) s += `<rect x="${(i * 97) % 1080}" y="${(i * 211) % 1920}" width="${40 + (i * 17) % 60}" height="6" fill="#000" opacity=".25"/>`;
  // потолок, стены, пол
  s += `<polygon points="${540 - fw / 2},${fy0} ${540 + fw / 2},${fy0} ${bx1},${by0} ${bx0},${by0}" fill="#5d574e"/>`;
  s += `<polygon points="${540 - fw / 2},${fy0} ${bx0},${by0} ${bx0},${by1} ${540 - fw / 2},2000" fill="#7a7368"/><polygon points="${540 + fw / 2},${fy0} ${bx1},${by0} ${bx1},${by1} ${540 + fw / 2},2000" fill="#6c665c"/>`;
  s += `<rect x="${bx0}" y="${by0}" width="${bw}" height="${by1 - by0}" fill="#8a8378"/>`;
  s += `<polygon points="${bx0},${by1} ${bx1},${by1} ${540 + fw / 2},2000 ${540 - fw / 2},2000" fill="#4a4036"/>`;
  for (let i = 1; i < 8; i++) { const k = i / 8; s += `<line x1="${lerp(bx0, 540 - fw / 2, 0) + bw * k}" y1="${by1}" x2="${540 - fw / 2 + fw * k}" y2="2000" stroke="#3a3229" stroke-width="3"/>`; }
  // трещины (чем меньше комната, тем больше)
  const cr = clamp((1 - q.W) * 1.4);
  if (cr > 0) s += `<path d="M${bx0 + bw * 0.2},${by0 + 20} l20,60 l-14,50 l26,70" stroke="#4a443b" stroke-width="4" fill="none" opacity="${cr}"/><path d="M${bx1 - 30},${by1 - 30} l-30,-50 l12,-40" stroke="#4a443b" stroke-width="4" fill="none" opacity="${cr}"/>`;
  // люк и лампа
  s += `<rect x="${540 - 70 * q.W}" y="${lerp(fy0, by0, 0.45) - 14}" width="${140 * q.W}" height="28" fill="#3e3a33"/>`;
  if (q.hatch) s += `<rect x="${540 - 60 * q.W}" y="${lerp(fy0, by0, 0.45) - 10}" width="${120 * q.W}" height="20" fill="#e8d9a8" opacity="${q.hatch}"/>`;
  if (q.food) s += `<g transform="translate(540 ${lerp(lerp(fy0, by0, 0.45), 1330, q.food)})"><line x1="0" y1="-400" x2="0" y2="-40" stroke="#222" stroke-width="3"/><rect x="-50" y="-40" width="100" height="70" rx="6" fill="#b08a54"/><rect x="-50" y="-40" width="100" height="14" fill="#8a6a3e"/></g>`;
  const ly = lerp(fy0, by0, 0.75);
  s += `<line x1="540" y1="${lerp(fy0, by0, 0.6)}" x2="540" y2="${ly}" stroke="#222" stroke-width="3"/><ellipse cx="540" cy="${ly + 10}" rx="${40 * q.W + 14}" ry="12" fill="#cfc3a0"/>
    <circle cx="540" cy="${ly + 40}" r="${700 * Math.max(q.W, 0.4)}" fill="url(#gAmber)" opacity="${0.35 * q.lamp}"/>`;
  // экран на задней стене
  if (q.screen) s += `<rect x="${540 - 150 * q.W - 20}" y="${by0 + 70}" width="${300 * q.W + 40}" height="${120 + 60 * q.W}" rx="10" fill="#0d1218" stroke="#2c3440" stroke-width="5"/>${q.screen}`;
  // кнопка на левой стене
  if (q.button) { const yb2 = 1420, xb = wallX(q.W, q.Hc, yb2, -1) + 14; s += `<rect x="${xb - 6}" y="${yb2 - 60}" width="70" height="110" rx="10" fill="#3a3d44"/><circle cx="${xb + 29}" cy="${yb2 - 5}" r="22" fill="${P.red}" opacity="${q.button}"/><circle cx="${xb + 29}" cy="${yb2 - 5}" r="110" fill="url(#gRed)" opacity="${q.button * (0.7 + 0.3 * Math.sin(t * 6))}"/>`; }
  // дверь: задняя стена отъезжает, за ней свет
  if (q.door) { s += `<rect x="${bx0}" y="${by0}" width="${bw}" height="${by1 - by0}" fill="#fff6d8"/><rect x="${bx0 + bw * q.door}" y="${by0}" width="${bw}" height="${by1 - by0}" fill="#8a8378"/>
    <polygon points="${bx0},${by1} ${bx0 + bw * q.door},${by1} ${540 + fw * q.door},2000 ${540 - fw / 2},2000" fill="#fff6d8" opacity=".35"/>`; }
  if (q.night) s += `<rect width="1080" height="1920" fill="#05070d" opacity="${0.6 * q.night}"/>`;
  return s;
}
// ── плашки
function pill(x, y, text, col, bg = '#0d1218', fs = 46) {
  const w = 40 + text.length * fs * 0.6;
  return `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-fs * 0.95}" width="${w}" height="${fs * 1.45}" rx="${fs * 0.72}" fill="${bg}" opacity=".92" stroke="${col}" stroke-width="4"/>
    <text x="0" y="0" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="${fs}" fill="${col}">${text}</text></g>`;
}
const hud = (day, size, col = P.amber) => pill(540, 170, day, '#e9eef5') + (size ? pill(540, 280, size, col) : '');
// ── иконки предметов
const ICON = {
  mat: `<rect x="-70" y="-30" width="140" height="60" rx="14" fill="#4a78b8"/>${[-40, -10, 20, 50].map(x => `<line x1="${x}" y1="-30" x2="${x}" y2="30" stroke="#3a62a0" stroke-width="6"/>`).join('')}`,
  water: [-36, 0, 36].map(x => `<rect x="${x - 14}" y="-40" width="28" height="80" rx="8" fill="${P.cyan}" opacity=".8"/><rect x="${x - 7}" y="-52" width="14" height="14" fill="#2a6a86"/>`).join(''),
  book: `<rect x="-46" y="-56" width="92" height="112" rx="6" fill="#b83a3a"/><rect x="-46" y="-56" width="14" height="112" fill="#8a2a2a"/><rect x="-24" y="-30" width="56" height="8" fill="#e8d0a0"/>`
};
function card(t, filled) {
  let s = `<rect x="90" y="520" width="900" height="560" rx="40" fill="#1b1e26" stroke="#3a3f4c" stroke-width="6"/>
    <text x="540" y="640" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="64" fill="#e9eef5">ВСЕГО 3 ПРЕДМЕТА</text>`;
  ['mat', 'water', 'book'].forEach((k, i) => {
    const x = 250 + i * 290, f = filled[i];
    s += `<rect x="${x - 115}" y="700" width="230" height="300" rx="24" fill="${f > 0 ? '#262b36' : 'none'}" stroke="${f > 0 ? P.amber : '#5a6070'}" stroke-width="6" stroke-dasharray="${f > 0 ? '0' : '18 12'}"/>`;
    s += f > 0 ? `<g transform="translate(${x} 850) scale(${0.6 + 0.6 * f})" opacity="${f}">${ICON[k]}</g>` : `<text x="${x}" y="880" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="110" fill="#5a6070">?</text>`;
  });
  return s;
}
function moneyRain(t, k = 1) {
  let s = '';
  for (let i = 0; i < 40; i++) { const x = hash(i) * 1080, y = ((hash(i + 3) * 2200 + t * (500 + hash(i + 7) * 400)) % 2200) - 200, r = (t * 90 + i * 40) % 360;
    s += `<g transform="translate(${x} ${y}) rotate(${r})" opacity="${k}"><rect x="-50" y="-24" width="100" height="48" rx="6" fill="#3fae5a"/><rect x="-40" y="-16" width="80" height="32" rx="4" fill="none" stroke="#2a7a3e" stroke-width="4"/><circle r="10" fill="#2a7a3e"/></g>`; }
  return s;
}
const MONEY = (n, col = G) => pill(540, 170, n, col, '#0d1218', 58);
// герой в комнате: ширина зазора на уровне y
const inRoom = (W, Hc, y, sc, body) => at(540, y, sc, body);

SCENES = [];
// 0 · 500 миллионов, одно условие
SCENES.push([0, (t, u) => {
  const n = Math.floor(500000000 * ease((t - 1.0) / 2.4)), str = n.toLocaleString('ru-RU').replace(/ /g, ' ') + ' ₽';
  const s = full(CREAM) + moneyRain(t, 0.35) + at(540, 1700, 2.2, hero({ eyes: 'wide', mouth: 'o', armL: [40, -30], armR: [-40, 30] })) + MONEY(str);
  return cam(540, 960, 1.0 + 0.04 * u, s, t, 0.4) + (t > wt(0, 'условие') - 0.2 ? pill(540, 330, 'ОДНО УСЛОВИЕ', P.red, '#0d1218', 50) : '');
}]);
// 1 · 30 дней в комнате, которая сжимается
SCENES.push([ls(1) - 0.3, (t, u) => {
  const demo = t > wt(1, 'становится') - 0.2 ? 1 - 0.45 * Math.abs(Math.sin((t - wt(1, 'становится')) * 1.6)) : 1;
  let s = room(t, { W: demo }) + inRoom(demo, 1, 1620, 1.05, hero({ look: 0, eyes: 'open' }));
  if (demo < 1) s += `<text x="${wallX(demo, 1, 1500, -1) + 70}" y="1500" font-family="Inter Display" font-weight="900" font-size="90" fill="${P.red}">→</text><text x="${wallX(demo, 1, 1500, 1) - 160}" y="1500" font-family="Inter Display" font-weight="900" font-size="90" fill="${P.red}">←</text>`;
  return cam(540, 1100, 1.0, s, t, 0.4) + pill(540, 170, '30 ДНЕЙ В КОМНАТЕ', '#e9eef5');
}]);
// 2-3 · три предмета: матрас, вода, книга
SCENES.push([ls(2) - 0.3, (t, u) => {
  const f = [ramp(t, wt(3, 'матрас') - 0.1, 0.3), ramp(t, wt(3, 'воду') - 0.1, 0.3), ramp(t, wt(3, 'книгу') - 0.1, 0.3)];
  return cam(540, 900, 1.0 + 0.04 * u, full('#111318') + card(t, f), t, 0.3);
}]);
// 4 · дни 1–6: уютно, 10×10, еда через люк
SCENES.push([ls(4) - 0.3, (t, u) => {
  const food = ramp(t, wt(4, 'еду') - 0.2, 1.4), hatch = ramp(t, wt(4, 'еду') - 0.4, 0.3);
  let s = room(t, { hatch, food: food * (1 - ramp(t, le(4) + 0.4, 0.3)) });
  s += `<g transform="translate(540 1560)">${ICON.mat.replace('rx="14"', 'rx="14" transform="scale(2.4 1.4)"')}</g>`;
  s += at(380, 1700, 0.95, hero({ mouth: 'smile', armL: [30, -100], armR: [-30, 100] })) + `<g transform="translate(395 1395) rotate(-10) scale(.8)">${ICON.book}</g>` + `<g transform="translate(760 1620) scale(1.1)">${ICON.water}</g>`;
  return cam(540, 1150, 1.02 + 0.05 * u, s, t, 0.3) + hud('ДНИ 1–6', '10 × 10 м', G);
}]);
// 5 · седьмой день: стены сдвинулись, скрип по ночам
SCENES.push([ls(5) - 0.3, (t, u) => {
  const tm = wt(5, 'сдвинулись') - 0.3, W = 1 - 0.2 * ramp(t, tm, 1.4), sh = t > tm && t < tm + 1.4 ? (Math.random() - 0.5) * 14 : 0;
  const night = ramp(t, wt(5, 'ночам') - 0.3, 0.5);
  let s = room(t, { W, night }) + `<g transform="translate(540 1560)">${ICON.mat.replace('rx="14"', 'rx="14" transform="scale(2.2 1.4)"')}</g>` + at(540, 1650, 0.95, hero({ eyes: night > 0.5 ? 'wide' : 'open', look: night > 0.5 ? -4 : 0 }));
  if (night > 0.5) for (let i = 0; i < 3; i++) s += `<path d="M${wallX(W, 1, 1300, -1) + 20 + i * 18},${1200 + i * 30} q20,20 0,40" stroke="#e9eef5" stroke-width="5" fill="none" opacity="${0.5 * Math.abs(Math.sin(t * 5 + i))}"/>`;
  return `<g transform="translate(${sh} 0)">${cam(540, 1150, 1.05, s, t, 0.3)}</g>` + hud('ДЕНЬ 7', '8 × 8 м', P.amber);
}]);
// 6 · двенадцатый: матрас не помещается, спишь свернувшись, потолок опускается
SCENES.push([ls(6) - 0.3, (t, u) => {
  const Hc = 1 - 0.15 * ramp(t, wt(6, 'потолок') - 0.2, 1.4);
  let s = room(t, { W: 0.6, Hc }) + `<g transform="translate(${wallX(0.6, Hc, 1500, 1) - 60} 1400) rotate(-70)">${ICON.mat.replace('rx="14"', 'rx="14" transform="scale(2 1.3)"')}</g>`;
  s += at(730, 1730, 0.78, hero({ eyes: 'closed', mouth: 'sad', legL: 80, legL2: -120, legR: 70, legR2: -110, armL: [60, -80], armR: [-60, 80] }), -85);
  return cam(540, 1250, 1.15, s, t, 0.3) + hud('ДЕНЬ 12', '6 × 6 м', '#f08a3a');
}]);
// 7 · пятнадцатый: экран — нажми кнопку, награда вдвое меньше
SCENES.push([ls(7) - 0.3, (t, u) => {
  const on = ramp(t, wt(7, 'загорается') - 0.1, 0.3), half = ramp(t, wt(7, 'вдвое') - 0.1, 0.4);
  const scr = `<text x="540" y="${0}" />`;
  let s = full('#0b0d12') + `<rect x="110" y="560" width="860" height="560" rx="30" fill="#0d1218" stroke="#2c3440" stroke-width="10"/>
    <circle cx="540" cy="840" r="600" fill="url(#gRed)" opacity="${0.25 * on}"/>`;
  if (on > 0) s += `<g opacity="${on}"><text x="540" y="700" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="64" fill="${P.red}">НАЖМИ КНОПКУ —</text>
    <text x="540" y="790" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="58" fill="#e9eef5">СТЕНЫ ОСТАНОВЯТСЯ</text>
    <text x="540" y="920" text-anchor="middle" font-family="Inter Display" font-weight="800" font-size="50" fill="#9fb0c6">НАГРАДА:</text>
    <text x="540" y="1020" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="78" fill="${half > 0.5 ? P.amber : G}">${half > 0.5 ? '250 000 000 ₽' : '500 000 000 ₽'}</text>
    ${half > 0.5 ? `<line x1="230" y1="${1000 - 0}" x2="850" y2="${1000}" stroke="${P.red}" stroke-width="0"/>` : ''}</g>`;
  return cam(540, 860, 1.0 + 0.05 * u, s, t, 0.4) + hud('ДЕНЬ 15', '5 × 5 м', '#f08a3a');
}]);
// 8 · кнопка горит под рукой
SCENES.push([ls(8) - 0.3, (t, u) => {
  const s = room(t, { W: 0.5, Hc: 0.85, button: 1 }) + at(470, 1700, 1.0, hero({ look: -5, head: -6, armL: [lerp(20, 70, ramp(t, ls(8), 1.2)), -20] }));
  return cam(lerp(540, 360, ease(u)), lerp(1250, 1420, ease(u)), lerp(1.1, 2.2, ease(u)), s, t, 0.3);
}]);
// 9 · ты не нажимаешь
SCENES.push([ls(9) - 0.3, (t, u) => {
  const s = room(t, { W: 0.5, Hc: 0.85, button: 1 }) + at(500, 1700, 1.0, hero({ look: 4, head: 6 * Math.sin(t * 8) * (1 - u), mouth: 'line', armL: [10, -6] }));
  return cam(480, 1350, 1.6, s, t, 0.3) + pill(540, 420, 'НЕ НАЖИМАЕШЬ', G, '#0d1218', 60);
}]);
// 10 · двадцатый: комната как лифт, сидишь, прижав колени
SCENES.push([ls(10) - 0.3, (t, u) => {
  let s = room(t, { W: 0.38, Hc: 0.78, button: 1 });
  s += at(540, 1690, 0.95, hero({ legL: 95, legL2: -150, legR: 85, legR2: -150, armL: [70, -60], armR: [-70, 60], mouth: 'sad', look: 0 }));
  s += `<g transform="translate(640 1660) rotate(20) scale(.6)">${ICON.book}</g>`;
  if (t > wt(10, 'трижды') - 0.3) s += pill(560, 1300, '× 3', P.cyan, '#0d1218', 60);
  return cam(540, 1300, 1.35, s, t, 0.3) + hud('ДЕНЬ 20', '3 × 3 м', P.red);
}]);
// 11 · двадцать девятый: стены касаются плеч, тяжело дышать
SCENES.push([ls(11) - 0.3, (t, u) => {
  const br = 1 + 0.03 * Math.sin(t * 5);
  let s = room(t, { W: 0.17, Hc: 0.72, button: 1 }) + `<g transform="translate(540 1700) scale(${br} 1)">${hero({ eyes: 'wide', mouth: 'o', sweat: 1, armL: [4, -2], armR: [-4, 2] }).replace(/^/, '')}</g>`;
  return cam(540, 1400, 1.5 + 0.2 * u, s, t, 0.6) + hud('ДЕНЬ 29', '1 × 1 м', P.red) + redVig(0.3 + 0.2 * Math.sin(t * 5));
}]);
// 12 · тридцатый день: щелчок, стена отъезжает — дверь
SCENES.push([ls(12) - 0.3, (t, u) => {
  const d = ramp(t, wt(12, 'отъезжает') - 0.3, 1.4);
  const s = room(t, { W: 0.17, Hc: 0.72, door: d }) + at(540, 1700, 1.0, hero({ back: true }));
  return cam(540, 1300, 1.5 - 0.3 * d, s, t, 0.3) + hud('ДЕНЬ 30', d > 0.5 ? 'СВОБОДА' : '1 × 1 м', d > 0.5 ? G : P.red) + full('#fff6d8', 0.25 * pulse(t, wt(12, 'щелчок'), 0.3));
}]);
// 13 · 500 миллионов — твои!
SCENES.push([ls(13) - 0.3, (t, u) => {
  const s = full(CREAM) + moneyRain(t, 1) + at(540, 1750, 2.2, hero({ mouth: 'smile', armL: [150, -20], armR: [-150, 20], eyes: 'open' }));
  return cam(540, 960, 1.0 + 0.04 * u, s, t, 0.5) + MONEY('500 000 000 ₽ ✓');
}]);
// 14 · вопрос к зрителю
SCENES.push([ls(14) - 0.3, (t, u) => {
  const k = ramp(t, ls(14) - 0.3, 0.3), k2 = ramp(t, wt(14, 'какие') - 0.2, 0.3);
  const btn = (y, label, col) => `<g transform="translate(540 ${y})"><rect x="-330" y="-70" width="660" height="140" rx="34" fill="#0f1424" stroke="${col}" stroke-width="6"/>
    <text x="0" y="18" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="50" fill="${col}">${label}</text></g>`;
  let s = `<g opacity="${k}">${full('#111318')}<text x="540" y="420" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="88" fill="#e9eef5">А ты бы нажал</text>
    <text x="540" y="520" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="88" fill="${P.red}">кнопку?</text>
    ${btn(680, 'НАЖАЛ · 250 млн', P.amber)}${btn(860, 'ТЕРПЕЛ · 500 млн', G)}</g>`;
  if (k2 > 0) s += `<g opacity="${k2}"><text x="540" y="1080" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="60" fill="#e9eef5">А какие 3 предмета взял бы ты?</text>
    ${[0, 1, 2].map(i => `<rect x="${170 + i * 260}" y="1140" width="220" height="260" rx="24" fill="none" stroke="#5a6070" stroke-width="6" stroke-dasharray="18 12"/><text x="${280 + i * 260}" y="1310" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="100" fill="#5a6070">?</text>`).join('')}</g>`;
  return s;
}]);
if (typeof module !== 'undefined') module.exports = { render, T_END };
