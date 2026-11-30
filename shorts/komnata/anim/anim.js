// «Комната, которая сжимается» v2 — динамичная версия. Библиотека: shorts/challenge_lib.js
T_END = le(14) + 1.6;
KEY = [
  [/^(пятьсот|миллионов|рублей|долларов|награда|вдвое|твои)/i, G],
  [/^(тридцать|тридцатый|седьмой|двенадцатый|пятнадцатый|двадцатый|двадцать|девятый|дней|три|десять|метров|метра|два)/i, P.amber],
  [/^(меньше|стены|кнопку|кнопка|горит|потолок|скрипят|тяжело|нажал|нажимаешь|плеч|трижды)/i, P.red],
  [/^(матрас|воду|книгу|экран|дверь|предмета)/i, P.cyan]
];
CARD_KEYS = ['mat', 'water', 'book'];
const MAT = (sx = 2.4, sy = 1.4) => ICON.mat.replace('rx="14"', `rx="14" transform="scale(${sx} ${sy})"`);
const SIT = { legL: 95, legL2: -150, legR: 85, legR2: -150, armL: [70, -60], armR: [-70, 60] };
const arrows = (W, Hc, y, k, t) => { const o = 30 * Math.sin(t * 8); return `<g opacity="${k}"><text x="${wallX(W, Hc, y, -1) + 40 + o}" y="${y}" font-family="Inter Display" font-weight="900" font-size="130" fill="${P.red}" stroke="#05070d" stroke-width="10" paint-order="stroke">→</text>
  <text x="${wallX(W, Hc, y, 1) - 170 - o}" y="${y}" font-family="Inter Display" font-weight="900" font-size="130" fill="${P.red}" stroke="#05070d" stroke-width="10" paint-order="stroke">←</text></g>`; };
const dustPuff = (x, y, k) => k <= 0 || k >= 1 ? '' : [0, 1, 2, 3, 4].map(i => `<circle cx="${x + Math.cos(i * 1.3) * 80 * k}" cy="${y - 200 * k * hash(i) + i * 40}" r="${20 + 30 * k}" fill="#cfc3a0" opacity="${0.5 * (1 - k)}"/>`).join('');
const sizePill = (txt, col) => stamp(1e9, 0, '', col) + pill(540, 300, txt, col, '#0d1218', 54);

SCENES = [];
// 0 · лицо крупно, счётчик 500 млн → «ОДНО УСЛОВИЕ»
SCENES.push([0, (t, u) => {
  const n = Math.floor(500000000 * ease((t - 0.6) / 1.8));
  return full(CREAM) + moneyRain(t, 0.6) + face(t, { eyes: 'wide', mouth: 'o', look: (noise(t, 3) - 0.5) * 6 }, 540, 2250, 3.2) + MONEY(money(n)) +
    stamp(t, wt(0, 'пятьсот') - 0.05, 'ПЯТЬСОТ МИЛЛИОНОВ', G, 420, 70, -4) + stamp(t, wt(0, 'условие') - 0.15, 'ОДНО УСЛОВИЕ', P.red, 1250, 90, 5);
}]);
SHAKE.push([wt(0, 'условие') - 0.1, 0.25, 12]);
// 1 · комната каждый день меньше: стены едут туда-обратно, стрелки
SCENES.push([ls(1) - 0.3, (t, u) => {
  const tS = wt(1, 'становится') - 0.2, k = ramp(t, tS, 0.3), W = 1 - 0.5 * k * Math.abs(Math.sin((t - tS) * 2.2));
  const s = room(t, { W }) + heroA(t, 540, 1650, 1.05, { eyes: k > 0 ? 'wide' : 'open', look: Math.sin(t * 6) * 6 * k, mouth: k > 0 ? 'o' : 'line' }) + arrows(W, 1, 1450, k, t);
  return cam(540, 1150, 1.0 + 0.08 * u, s, t, 0.4) + stamp(t, ls(1) - 0.2, '30 ДНЕЙ', P.amber, 420, 110) + stamp(t, wt(1, 'меньше') - 0.1, 'КАЖДЫЙ ДЕНЬ МЕНЬШЕ', P.red, 1250, 64, 4);
}]);
SHAKE.push([wt(1, 'меньше') - 0.05, 0.3, 14]);
// 2-3 · три предмета прыгают в слоты
SCENES.push([ls(2) - 0.3, (t, u) => {
  const f = [ramp(t, wt(3, 'матрас') - 0.15, 0.35), ramp(t, wt(3, 'воду') - 0.15, 0.35), ramp(t, wt(3, 'книгу') - 0.15, 0.35)];
  return cam(540, 860, 1.0 + 0.05 * u, full('#111318') + card(t, f) + heroA(t, 540, 2260, 1.7, { mouth: 'smile', look: [-5, 0, 5][f.filter(x => x > 0.5).length % 3] }), t, 0.3);
}]);
// 4 · дни 1–6: уютно, 10×10, еда падает из люка
SCENES.push([ls(4) - 0.3, (t, u) => {
  const t0 = ls(4) - 0.3, tF = wt(4, 'еду') - 0.3, fall = clamp((t - tF) / 0.7), bounce = fall >= 1 ? Math.abs(Math.sin((t - tF - 0.7) * 9)) * 30 * Math.exp(-(t - tF - 0.7) * 4) : 0;
  let s = room(t, { hatch: ramp(t, tF - 0.2, 0.2), food: fall * fall }) + `<g transform="translate(470 1580)">${MAT()}</g>`;
  s += heroA(t, 470, 1680, 1.1, Object.assign({}, SIT, { mouth: 'smile', look: fall > 0 ? 5 : 0, armL: [70, -100], armR: [-70, 100] }));
  s += `<g transform="translate(470 1420) rotate(-8) scale(.9)">${ICON.book}</g><g transform="translate(830 1620) scale(1.2)">${ICON.water}</g>`;
  return `<g transform="translate(0 ${-bounce})">${cam(560, 1300, lerp(1.0, 1.25, ease(u)), s, t, 0.3)}</g>` + progress(3, G) + (t > t0 + 0.9 ? pill(540, 300, '10 × 10 м', G, '#0d1218', 54) : '') + dayCard(t, t0 + 0.05, 'ДНИ 1–6');
}]);
// 5 · день 7: стены едут с грохотом и пылью; ночью скрипят
SCENES.push([ls(5) - 0.3, (t, u) => {
  const t0 = ls(5) - 0.3, tm = wt(5, 'сдвинулись') - 0.3, mv = ramp(t, tm, 1.0), W = 1 - 0.2 * mv, night = ramp(t, wt(5, 'ночам') - 0.3, 0.4);
  let s = room(t, { W }) + `<g transform="translate(540 1580)">${MAT(2.2, 1.4)}</g>` + heroA(t, 540, 1660, 1.05, { eyes: 'wide', look: night ? Math.sin(t * 5) * 7 : -6, mouth: 'o' });
  s += dustPuff(wallX(W, 1, 1700, -1), 1700, (t - tm) / 1.2) + dustPuff(wallX(W, 1, 1700, 1), 1700, (t - tm) / 1.2) + arrows(W, 1, 1450, mv > 0 && mv < 1 ? 1 : 0, t);
  if (night > 0) s += spot(540, 1350, 560, night) + ['СКРИП', 'СКРИИП'].map((w, i) => `<text x="${[150, 700][i]}" y="${[1100, 1250][i]}" font-family="Inter Display" font-weight="900" font-size="70" fill="#e9eef5" opacity="${night * Math.abs(Math.sin(t * 3 + i * 2))}" transform="rotate(${[-12, 10][i]} ${[250, 800][i]} ${[1100, 1250][i]})">${w}</text>`).join('');
  return cam(540, 1250, 1.1, s, t, 0.3) + progress(7) + pill(540, 300, mv > 0.5 ? '8 × 8 м' : '10 × 10 м', mv > 0.5 ? P.amber : G, '#0d1218', 54) + dayCard(t, t0 + 0.05, 'ДЕНЬ 7');
}]);
SHAKE.push([wt(5, 'сдвинулись') - 0.3, 1.0, 16]);
// 6 · день 12: матрас гнётся у стены, спишь свернувшись, потолок падает
SCENES.push([ls(6) - 0.3, (t, u) => {
  const t0 = ls(6) - 0.3, tC = wt(6, 'потолок') - 0.25, c = ramp(t, tC, 0.8), Hc = 1 - 0.15 * c;
  let s = room(t, { W: 0.6, Hc }) + `<g transform="translate(${wallX(0.6, Hc, 1500, 1) - 70} 1420) rotate(-70)">${MAT(2, 1.3)}</g>`;
  s += heroA(t, 730, 1740, 0.85, { eyes: c > 0 ? 'wide' : 'closed', mouth: 'sad', legL: 80, legL2: -120, legR: 70, legR2: -110, armL: [60, -80], armR: [-60, 80] }, -85);
  if (c > 0 && c < 1) s += `<text x="490" y="${lerp(520, 700, c)}" font-family="Inter Display" font-weight="900" font-size="150" fill="${P.red}" stroke="#05070d" stroke-width="10" paint-order="stroke">↓</text>`;
  return cam(560, lerp(1350, 1150, c), lerp(1.2, 1.05, c), s, t, 0.3) + progress(12, '#f08a3a') + pill(540, 300, '6 × 6 м', '#f08a3a', '#0d1218', 54) + dayCard(t, t0 + 0.05, 'ДЕНЬ 12');
}]);
SHAKE.push([wt(6, 'потолок') - 0.2, 0.8, 14]);
// 7 · день 15: экран — нажми кнопку; 500 млн тают до 250
SCENES.push([ls(7) - 0.3, (t, u) => {
  const t0 = ls(7) - 0.3, tQ = wt(7, 'нажми') - 0.15, tM = wt(7, 'вдвое') - 0.2;
  let s = full('#0b0d12') + `<rect x="80" y="500" width="920" height="1000" rx="36" fill="#0d1218" stroke="#2c3440" stroke-width="12"/><circle cx="540" cy="980" r="700" fill="url(#gRed)" opacity=".2"/>`;
  s += stamp(t, tQ, 'НАЖМИ КНОПКУ', P.red, 680, 96, -3) + (t > wt(7, 'стены') - 0.15 ? stamp(t, wt(7, 'стены') - 0.15, 'СТЕНЫ ОСТАНОВЯТСЯ', '#e9eef5', 840, 62, 2) : '');
  if (t > tM) { const n = Math.round(lerp(500, 250, ease((t - tM - 0.2) / 1.0))); s += `<text x="540" y="1150" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="120" fill="${n < 500 ? P.amber : G}">$${n} 000 000</text>` + stamp(t, tM, 'НАГРАДА ×½', P.red, 1340, 80, -6); }
  return s + progress(15, P.red) + dayCard(t, t0 + 0.05, 'ДЕНЬ 15');
}]);
SHAKE.push([wt(7, 'вдвое') - 0.15, 0.3, 14]);
// 8 · кнопка пульсирует, палец тянется
SCENES.push([ls(8) - 0.3, (t, u) => {
  const b = 0.5 + 0.5 * Math.sin(t * 8), f = ease(u);
  const s = full('#2a2622') + `<rect x="300" y="600" width="480" height="640" rx="40" fill="#3a3d44"/><circle cx="540" cy="920" r="${150 + 10 * b}" fill="${P.red}"/><circle cx="540" cy="920" r="420" fill="url(#gRed)" opacity="${0.6 + 0.4 * b}"/>
    <text x="540" y="945" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="60" fill="#fff">СТОП</text>
    <g transform="translate(${lerp(980, 700, f)} ${lerp(1700, 1150, f)}) rotate(-35)"><rect x="-30" y="0" width="60" height="340" rx="30" fill="${P.skin}"/><rect x="-70" y="230" width="140" height="460" rx="40" fill="#c8643a"/></g>`;
  return cam(540, 960, 1.0 + 0.15 * f, s, t, 0.5) + redVig(0.3 * b) + progress(15, P.red);
}]);
// 9 · не нажимаешь — рука отдёргивается
SCENES.push([ls(9) - 0.3, (t, u) => {
  const k = ramp(t, wt(9, 'нажимаешь') - 0.3, 0.25);
  const s = full('#2a2622') + `<rect x="300" y="600" width="480" height="640" rx="40" fill="#3a3d44"/><circle cx="540" cy="920" r="150" fill="${P.red}"/><circle cx="540" cy="920" r="420" fill="url(#gRed)" opacity=".7"/>
    <text x="540" y="945" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="60" fill="#fff">СТОП</text>
    <g transform="translate(${lerp(700, 1000, k)} ${lerp(1150, 1600, k)}) rotate(-35)"><rect x="-30" y="0" width="60" height="340" rx="30" fill="${P.skin}"/><rect x="-70" y="230" width="140" height="460" rx="40" fill="#c8643a"/></g>`;
  return s + stamp(t, wt(9, 'нажимаешь') - 0.1, 'НЕ НАЖИМАЕШЬ', G, 450, 90) + progress(15, P.red);
}]);
// 10 · день 20: как лифт, качается, обнимая колени; книга × 3
SCENES.push([ls(10) - 0.3, (t, u) => {
  const t0 = ls(10) - 0.3, rock = Math.sin(t * 3) * 6;
  let s = room(t, { W: 0.38, Hc: 0.78, button: 1 }) + heroA(t, 540, 1700, 1.0, Object.assign({}, SIT, { mouth: 'sad', look: Math.sin(t * 2) * 4 }), rock);
  s += `<g transform="translate(650 1660) rotate(${20 + 10 * Math.sin(t * 6)}) scale(.6)">${ICON.book}</g>`;
  s = cam(540, 1350, 1.4 + 0.15 * u, s, t, 0.3);
  return s + (t > wt(10, 'трижды') - 0.15 ? stamp(t, wt(10, 'трижды') - 0.15, 'КНИГА × 3', P.cyan, 520, 80, 6) : '') + progress(20, P.red) + pill(540, 300, '3 × 3 м', P.red, '#0d1218', 54) + dayCard(t, t0 + 0.05, 'ДЕНЬ 20');
}]);
// 11 · день 29: лицо крупно, стены давят с двух сторон, тяжело дышать
SCENES.push([ls(11) - 0.3, (t, u) => {
  const t0 = ls(11) - 0.3, br = Math.sin(t * 5), gap = 285 + 14 * br - 45 * ease(u);
  let s = full('#2a2620') + face(t, { eyes: 'wide', mouth: 'o', sweat: 1, armL: [4, -2], armR: [-4, 2], look: Math.sin(t * 4) * 4 }, 540, 2250, 3.2);
  s += `<rect x="${540 - gap - 900}" y="0" width="900" height="1920" fill="#8a8378"/><rect x="${540 - gap - 40}" y="0" width="40" height="1920" fill="#3a352e"/><path d="M${540 - gap - 300},300 l40,90 l-30,80 l50,120" stroke="#4a443b" stroke-width="8" fill="none"/>
    <rect x="${540 + gap}" y="0" width="900" height="1920" fill="#7a7368"/><rect x="${540 + gap}" y="0" width="40" height="1920" fill="#3a352e"/><path d="M${540 + gap + 200},900 l-40,90 l30,80" stroke="#4a443b" stroke-width="8" fill="none"/>
    <circle cx="${540 - gap - 60}" cy="1300" r="40" fill="${P.red}"/><circle cx="${540 - gap - 60}" cy="1300" r="160" fill="url(#gRed)" opacity="${0.6 + 0.4 * Math.sin(t * 6)}"/>`;
  return s + progress(29, P.red) + pill(540, 300, '1 × 1 м', P.red, '#0d1218', 54) + dayCard(t, t0 + 0.05, 'ДЕНЬ 29') + redVig(0.35 + 0.25 * br);
}]);
// 12 · день 30: щелчок — стена отъезжает — свет, бежишь к двери
SCENES.push([ls(12) - 0.3, (t, u) => {
  const t0 = ls(12) - 0.3, tK = wt(12, 'щелчок') - 0.1, d = ramp(t, wt(12, 'отъезжает') - 0.3, 1.0), run = ramp(t, wt(12, 'дверь') - 0.2, 1.2), sw = run > 0 && run < 1 ? Math.sin(t * 9) * 18 : 0;
  const s = room(t, { W: 0.17, Hc: 0.72, door: d }) + heroA(t, 540, lerp(1700, 1380, run), lerp(1.0, 0.55, run), { back: true, legL: sw, legR: -sw, armL: [-sw, 0], armR: [sw, 0] });
  return cam(540, 1300, 1.5 - 0.3 * d, s, t, 0.3) + stamp(t, tK, 'ЩЁЛК', '#e9eef5', 420, 100, -8) + full('#fff6d8', 0.6 * pulse(t, wt(12, 'отъезжает') - 0.2, 0.5)) + progress(30, G) + dayCard(t, t0 + 0.05, 'ДЕНЬ 30');
}]);
SHAKE.push([wt(12, 'щелчок') - 0.05, 0.25, 16]);
// 13 · $500 млн — твои! прыгает в деньгах
SCENES.push([ls(13) - 0.3, (t, u) => {
  const j = Math.abs(Math.sin(t * 7)) * 60;
  return full(CREAM) + moneyRain(t, 1) + moneyRain(t + 3.3, 1) + heroA(t, 540, 1750 - j, 2.2, { mouth: 'smile', armL: [150 + 15 * Math.sin(t * 14), -20], armR: [-150 - 15 * Math.sin(t * 14), 20] }) + MONEY('$500 000 000 ✓') + stamp(t, ls(13) - 0.1, 'ТВОИ!', G, 420, 130, -6);
}]);
// 14 · вопросы зрителю
SCENES.push([ls(14) - 0.3, (t, u) => {
  const k2 = ramp(t, wt(14, 'какие') - 0.2, 0.3);
  const btn = (y, label, col, t0) => { const b = bounceIn(t, t0); return b ? `<g transform="translate(540 ${y}) scale(${b})"><rect x="-330" y="-70" width="660" height="140" rx="34" fill="#0f1424" stroke="${col}" stroke-width="6"/>
    <text x="0" y="18" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="50" fill="${col}">${label}</text></g>` : ''; };
  let s = full('#111318') + stamp(t, ls(14) - 0.3, 'А ТЫ БЫ НАЖАЛ?', P.red, 440, 90, -3) + btn(680, 'НАЖАЛ · $250 млн', P.amber, ls(14) + 0.3) + btn(860, 'ТЕРПЕЛ · $500 млн', G, ls(14) + 0.6);
  if (k2 > 0) s += `<g opacity="${k2}"><text x="540" y="1080" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="60" fill="#e9eef5">А какие 3 предмета взял бы ты?</text>
    ${[0, 1, 2].map(i => `<g transform="translate(${280 + i * 260} 1270) scale(${bounceIn(t, wt(14, 'какие') + i * 0.15)})"><rect x="-110" y="-130" width="220" height="260" rx="24" fill="none" stroke="#5a6070" stroke-width="6" stroke-dasharray="18 12"/><text x="0" y="40" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="100" fill="#5a6070">?</text></g>`).join('')}</g>`;
  return s;
}]);
if (typeof module !== 'undefined') module.exports = { render, T_END };
