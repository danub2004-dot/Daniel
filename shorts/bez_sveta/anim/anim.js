// «30 дней без света» — челлендж-шортс. render(t) из common/lib.js
T_END = le(14) + 1.6;
KEY = [
  [/^(триста|миллионов|рублей|награда|минус|твои)/i, '#7fe08a'],
  [/^(тридцать|тридцатый|седьмой|двенадцатый|пятнадцатый|двадцатый|двадцать|девятый|дней|день|три|десять|сто)/i, P.amber],
  [/^(темноте|дыхание|сердце|силуэты|отвечают|ближе|никого|включил|включаешь|включить|два)/i, P.red],
  [/^(одеяло|часы|плеер|свет|пятна|предмета)/i, P.cyan]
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
ICON.blanket = `<rect x="-70" y="-50" width="140" height="100" rx="12" fill="#7a4fa0"/>${[-40, 0, 40].map(x => `<line x1="${x}" y1="-50" x2="${x}" y2="50" stroke="#5e3a80" stroke-width="8"/>`).join('')}${[-20, 20].map(y => `<line x1="-70" y1="${y}" x2="70" y2="${y}" stroke="#5e3a80" stroke-width="8"/>`).join('')}`;
ICON.clock = `<circle r="62" fill="#e8e1cf" stroke="#3a3f4c" stroke-width="10"/><line x1="0" y1="0" x2="0" y2="-40" stroke="#222" stroke-width="7" stroke-linecap="round"/><line x1="0" y1="0" x2="28" y2="10" stroke="#222" stroke-width="7" stroke-linecap="round"/><circle r="6" fill="#222"/>`;
ICON.player = `<rect x="-40" y="-60" width="80" height="120" rx="14" fill="#3a3f4c"/><circle cx="0" cy="18" r="24" fill="#22252c"/><rect x="-28" y="-48" width="56" height="34" rx="4" fill="#5a6070"/><path d="M-40,-30 Q-90,-60 -70,40" stroke="#e8e8ea" stroke-width="5" fill="none"/><circle cx="-70" cy="44" r="10" fill="#e8e8ea"/>`;
let CARD_KEYS = ['blanket', 'clock', 'player'];
function card(t, filled) {
  let s = `<rect x="90" y="520" width="900" height="560" rx="40" fill="#1b1e26" stroke="#3a3f4c" stroke-width="6"/>
    <text x="540" y="640" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="64" fill="#e9eef5">ВСЕГО 3 ПРЕДМЕТА</text>`;
  CARD_KEYS.forEach((k, i) => {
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


// ── темнота: всё почти чёрное, видны только белки глаз
const DARK = (k = 0.8) => `<rect width="1080" height="1920" fill="#020306" opacity="${k}"/>`;
const eyesInDark = (x, y, s, look = 0, blink = false) => blink ? '' : `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-14" cy="-378" rx="9" ry="11" fill="#e9eef5"/><ellipse cx="14" cy="-378" rx="9" ry="11" fill="#e9eef5"/><circle cx="${-14 + look}" cy="-378" r="5" fill="#000"/><circle cx="${14 + look}" cy="-378" r="5" fill="#000"/></g>`;
const breathWaves = (x, y, k, t) => [0, 1, 2].map(i => `<path d="M${x + i * 26},${y - i * 10} q${30 + i * 8},${50 + i * 10} 0,${100 + i * 20}" stroke="#e9eef5" stroke-width="6" fill="none" opacity="${k * (0.7 - i * 0.2) * (0.5 + 0.5 * Math.sin(t * 3.5))}"/>`).join('');
const sveta = (txt, col) => pill(540, 280, txt, col);
SCENES = [];
// 0 · 300 миллионов, 30 дней в полной темноте
SCENES.push([0, (t, u) => {
  const n = Math.floor(300000000 * ease((t - 1.0) / 2.4)), str = n.toLocaleString('ru-RU').replace(/ /g, ' ') + ' ₽';
  const tD = wt(0, 'темноте') - 0.3, d = ramp(t, tD, 0.6);
  let s = full(CREAM) + moneyRain(t, 0.35 * (1 - d)) + at(540, 1700, 2.2, hero({ eyes: 'wide', mouth: 'o', armL: [40, -30], armR: [-40, 30] }));
  s += DARK(0.94 * d) + (d > 0.5 ? eyesInDark(540, 1700, 2.2) : '');
  return cam(540, 960, 1.0 + 0.04 * u, s, t, 0.4) + MONEY(str) + (t > wt(0, 'условие') - 0.2 ? pill(540, 330, '30 ДНЕЙ В ТЕМНОТЕ', P.red, '#0d1218', 50) : '');
}]);
// 1 · ни ламп, ни телефона, ни искры
SCENES.push([ls(1) - 0.3, (t, u) => {
  const x = (w, x0) => ramp(t, wt(1, w) - 0.1, 0.25);
  const item = (cx, k, ic) => k > 0 ? `<g transform="translate(${cx} 900)" opacity="${k}">${ic}<line x1="-90" y1="-90" x2="90" y2="90" stroke="${P.red}" stroke-width="16" stroke-linecap="round"/><line x1="90" y1="-90" x2="-90" y2="90" stroke="${P.red}" stroke-width="16" stroke-linecap="round"/></g>` : '';
  const lamp = `<circle cy="-10" r="56" fill="#f2cf6b"/><rect x="-24" y="40" width="48" height="40" rx="6" fill="#8d939c"/>`;
  const phone = `<rect x="-46" y="-80" width="92" height="160" rx="16" fill="#22252c"/><rect x="-36" y="-64" width="72" height="120" rx="6" fill="${P.cyan}"/>`;
  const fire = `<path d="M0,70 Q-60,20 -20,-30 Q-10,10 10,-70 Q60,-10 40,40 Q30,70 0,70Z" fill="#f08a3a"/><path d="M0,60 Q-26,30 -6,0 Q0,20 14,-20 Q34,20 20,50Z" fill="#f2cf6b"/>`;
  return cam(540, 960, 1.0, full('#111318') + item(220, x('ламп'), lamp) + item(540, x('телефона'), phone) + item(860, x('искры'), fire), t, 0.3);
}]);
// 2 · одеяло, часы, плеер
SCENES.push([ls(2) - 0.3, (t, u) => {
  const f = [ramp(t, wt(2, 'одеяло') - 0.1, 0.3), ramp(t, wt(2, 'часы') - 0.1, 0.3), ramp(t, wt(2, 'плеер') - 0.1, 0.3)];
  return cam(540, 900, 1.0 + 0.04 * u, full('#111318') + card(t, f), t, 0.3);
}]);
// 3 · первые дни: еда в нише, щелчки часов
SCENES.push([ls(3) - 0.3, (t, u) => {
  let s = room(t, { lamp: 0 }) + `<g transform="translate(540 1600) scale(2.4 1.2)">${ICON.blanket}</g>` + at(540, 1700, 1.0, hero({ legL: 95, legL2: -150, legR: 85, legR2: -150, armL: [70, -60], armR: [-70, 60] }));
  s += DARK(0.78);
  s += eyesInDark(540, 1700, 1.0);
  const tk = Math.floor(t * 2) % 2;
  s += `<g transform="translate(760 1500)">${ICON.clock}</g><text x="760" y="1420" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="44" fill="#e9eef5" opacity="${tk ? 0.9 : 0.3}">тик</text>`;
  return cam(540, 1250, 1.05 + 0.05 * u, s, t, 0.3) + hud('ДНИ 1–6', null) + sveta('СВЕТ: 0%', P.red);
}]);
// 4 · седьмой день: цветные пятна, силуэты
SCENES.push([ls(4) - 0.3, (t, u) => {
  let s = room(t, { lamp: 0 }) + at(540, 1700, 1.0, hero({})) + DARK(0.82) + eyesInDark(540, 1700, 1.0, (noise(t, 2) - 0.5) * 10);
  const k = ramp(t, wt(4, 'цветные') - 0.3, 0.5), sil = ramp(t, wt(4, 'силуэты') - 0.2, 0.5);
  for (let i = 0; i < 7; i++) s += `<circle cx="${200 + hash(i) * 680 + Math.sin(t + i) * 40}" cy="${700 + hash(i + 4) * 800}" r="${60 + hash(i + 2) * 90}" fill="${['#e2463f', '#7fdcff', '#e8a33d', '#7fe08a', '#b07fe0'][i % 5]}" opacity="${0.22 * k * (0.5 + 0.5 * Math.sin(t * 2 + i))}"/>`;
  if (sil > 0) s += `<g opacity="${0.35 * sil * (0.6 + 0.4 * Math.sin(t * 3))}">${at(250, 1680, 1.1, breather({ op: 1, tilt: 10 }))}</g>`;
  return cam(540, 1250, 1.1, s, t, 0.4) + hud('ДЕНЬ 7', null) + sveta('СВЕТ: 0%', P.red);
}]);
// 5 · двенадцатый: плеер сел, тишина, слышно сердце
SCENES.push([ls(5) - 0.3, (t, u) => {
  const off = ramp(t, wt(5, 'садится') - 0.1, 0.3), hb = t > wt(5, 'сердце') - 0.6;
  let s = full('#020306') + `<g transform="translate(540 820) scale(2.2)">${ICON.player}</g>` + `<rect x="452" y="636" width="176" height="75" fill="#000" opacity="${off * 0.8}"/>`;
  if (off > 0.5) s += `<text x="540" y="1110" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="56" fill="${P.red}">БАТАРЕЯ 0%</text>`;
  if (hb) { const b = Math.max(pulse((t * 1.1) % 1, 0, 0.25), pulse((t * 1.1) % 1, 0.3, 0.25)); s += `<g transform="translate(540 1350) scale(${1 + 0.18 * b})"><path d="M0,60 C-120,-30 -60,-120 0,-60 C60,-120 120,-30 0,60Z" fill="${P.red}"/></g>`; }
  return cam(540, 960, 1.0 + 0.05 * u, s, t, 0.3) + hud('ДЕНЬ 12', null) + sveta('СВЕТ: 0%', P.red);
}]);
// 6 · пятнадцатый: дыхание, не своё, совсем рядом
SCENES.push([ls(6) - 0.3, (t, u) => {
  const k = ramp(t, wt(6, 'дыхание') - 0.2, 0.5), near = ramp(t, wt(6, 'рядом') - 0.3, 0.6);
  let s = room(t, { lamp: 0 }) + at(540, 1700, 1.0, hero({})) + DARK(0.82) + eyesInDark(540, 1700, 1.0, -8 * near);
  s += breathWaves(lerp(820, 640, near), lerp(1150, 1260, near), k, t);
  return cam(lerp(540, 600, near), 1300, 1.1 + 0.4 * near, s, t, 0.4) + hud('ДЕНЬ 15', null) + sveta('СВЕТ: 0%', P.red) + redVig(0.4 * near);
}]);
// 7 · голос из динамика: свет на 10 секунд, минус 100 млн
SCENES.push([ls(7) - 0.3, (t, u) => {
  const on = ramp(t, wt(7, 'включить') - 0.1, 0.3), minus = ramp(t, wt(7, 'минус') - 0.1, 0.3);
  let s = full('#06070b') + `<g transform="translate(540 560)"><rect x="-120" y="-80" width="240" height="160" rx="20" fill="#22252c"/>${[0, 1, 2, 3, 4].map(i => `<line x1="-80" y1="${-50 + i * 25}" x2="80" y2="${-50 + i * 25}" stroke="#0d0e12" stroke-width="10"/>`).join('')}</g>`;
  s += [0, 1, 2].map(i => `<path d="M${680 + i * 40},${500 - i * 20} q40,60 0,120" stroke="${P.cyan}" stroke-width="8" fill="none" opacity="${0.6 * Math.abs(Math.sin(t * 6 + i))}"/>`).join('');
  if (on > 0) s += `<g opacity="${on}"><text x="540" y="900" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="74" fill="#f2cf6b">ВКЛЮЧИТЬ СВЕТ</text>
    <text x="540" y="990" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="74" fill="#f2cf6b">НА 10 СЕКУНД?</text></g>`;
  if (minus > 0) s += `<g opacity="${minus}"><text x="540" y="1150" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="88" fill="${P.red}">−100 000 000 ₽</text></g>`;
  return cam(540, 860, 1.0 + 0.05 * u, s, t, 0.4) + hud('ДЕНЬ 15', null);
}]);
// 8 · дыхание замолкает — ждёт
SCENES.push([ls(8) - 0.3, (t, u) => {
  const st = ramp(t, wt(8, 'замолкает') - 0.2, 0.4);
  let s = room(t, { lamp: 0 }) + at(540, 1700, 1.0, hero({})) + DARK(0.82) + eyesInDark(540, 1700, 1.0, -8) + breathWaves(640, 1260, 1 - st, t);
  s += `<g opacity="${0.4 * st}">${eyesInDark(700, 1740, 1.05, -10).replace(/#e9eef5/g, '#9fb0c6')}</g>`;
  return cam(600, 1300, 1.5, s, t, 0.3) + hud('ДЕНЬ 15', null) + redVig(0.4);
}]);
// 9 · ты не включаешь
SCENES.push([ls(9) - 0.3, (t, u) => {
  const s = room(t, { lamp: 0 }) + at(540, 1700, 1.0, hero({})) + DARK(0.82) + eyesInDark(540, 1700, 1.0, 0, Math.floor(t * 3) % 4 === 0);
  return cam(540, 1300, 1.5, s, t, 0.3) + pill(540, 420, 'НЕ ВКЛЮЧАЕШЬ', G, '#0d1218', 60) + hud('ДЕНЬ 15', null);
}]);
// 10 · двадцатый: говоришь сам с собой — иногда отвечают
SCENES.push([ls(10) - 0.3, (t, u) => {
  let s = room(t, { lamp: 0 }) + at(540, 1700, 1.0, hero({ legL: 95, legL2: -150, legR: 85, legR2: -150, armL: [70, -60], armR: [-70, 60] })) + DARK(0.82) + eyesInDark(540, 1700, 1.0, 0);
  s += bubble(560, 1180, '…кто здесь?', wt(10, 'разговариваешь') - 0.1, t, false, 0.8);
  if (t > wt(10, 'отвечают') - 0.2) s += bubble(820, 1020, 'я', wt(10, 'отвечают') - 0.2, t, true, 0.9).replace('#e9eef5', '#2a2d35').replace('#141820', '#e2463f');
  return cam(560, 1250, 1.2, s, t, 0.3) + hud('ДЕНЬ 20', null) + sveta('СВЕТ: 0%', P.red);
}]);
// 11 · двадцать девятый: часы тикают, дыхание ближе
SCENES.push([ls(11) - 0.3, (t, u) => {
  const near = ramp(t, wt(11, 'дыхание') - 0.3, 1.2);
  let s = room(t, { lamp: 0 }) + at(540, 1700, 1.0, hero({})) + DARK(0.82) + eyesInDark(540, 1700, 1.0, -6) + breathWaves(lerp(700, 600, near), lerp(1250, 1290, near), 0.4 + 0.6 * near, t);
  s += `<g transform="translate(300 1450) scale(.8)">${ICON.clock.replace('stroke="#3a3f4c"', 'stroke="#3a3f4c" opacity=".35"')}</g>`;
  return cam(lerp(540, 590, near), lerp(1300, 1290, near), lerp(1.3, 2.4, near), s, t, 0.4) + hud('ДЕНЬ 29', null) + redVig(0.3 + 0.3 * near);
}]);
// 12 · тридцатый: щелчок, свет, никого — только два одеяла
SCENES.push([ls(12) - 0.3, (t, u) => {
  const tL = wt(12, 'свет') - 0.15, L = ramp(t, tL, 0.2), two = ramp(t, wt(12, 'два') - 0.3, 0.5);
  let s = room(t, { lamp: L }) + `<g transform="translate(400 1600) scale(2 1.1)">${ICON.blanket}</g>`;
  s += `<g opacity="${two}"><g transform="translate(760 1640) rotate(6) scale(2 1.1)">${ICON.blanket.replace(/#7a4fa0/g, '#4a5a70').replace(/#5e3a80/g, '#384658')}</g></g>`;
  s += at(400, 1700, 1.0, hero({ eyes: L > 0.5 ? 'closed' : 'open', mouth: 'line', armL: [150, -40] }));
  s += DARK(0.95 * (1 - L)) + full('#fff6d8', 0.7 * pulse(t, tL, 0.5));
  return cam(lerp(540, 620, ramp(t, wt(12, 'два') - 0.3, 1)), 1350, 1.05 + 0.3 * ramp(t, wt(12, 'два') - 0.3, 1.4), s, t, 0.3) + hud('ДЕНЬ 30', null) + sveta(L > 0.5 ? 'СВЕТ: 100%' : 'СВЕТ: 0%', L > 0.5 ? G : P.red);
}]);
// 13 · 300 миллионов — твои!
SCENES.push([ls(13) - 0.3, (t, u) => {
  const s = full(CREAM) + moneyRain(t, 1) + at(540, 1750, 2.2, hero({ mouth: 'smile', armL: [150, -20], armR: [-150, 20], eyes: 'open' }));
  return cam(540, 960, 1.0 + 0.04 * u, s, t, 0.5) + MONEY('300 000 000 ₽ ✓');
}]);
// 14 · вопрос к зрителю
SCENES.push([ls(14) - 0.3, (t, u) => {
  const k = ramp(t, ls(14) - 0.3, 0.3), k2 = ramp(t, wt(14, 'какие') - 0.2, 0.3);
  const btn = (y, label, col) => `<g transform="translate(540 ${y})"><rect x="-330" y="-70" width="660" height="140" rx="34" fill="#0f1424" stroke="${col}" stroke-width="6"/>
    <text x="0" y="18" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="50" fill="${col}">${label}</text></g>`;
  let s = `<g opacity="${k}">${full('#111318')}<text x="540" y="420" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="88" fill="#e9eef5">А ты бы включил</text>
    <text x="540" y="520" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="88" fill="#f2cf6b">свет?</text>
    ${btn(680, 'ВКЛЮЧИЛ · 200 млн', P.amber)}${btn(860, 'ТЕРПЕЛ · 300 млн', G)}</g>`;
  if (k2 > 0) s += `<g opacity="${k2}"><text x="540" y="1080" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="60" fill="#e9eef5">А какие 3 предмета взял бы ты?</text>
    ${[0, 1, 2].map(i => `<rect x="${170 + i * 260}" y="1140" width="220" height="260" rx="24" fill="none" stroke="#5a6070" stroke-width="6" stroke-dasharray="18 12"/><text x="${280 + i * 260}" y="1310" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="100" fill="#5a6070">?</text>`).join('')}</g>`;
  return s;
}]);
if (typeof module !== 'undefined') module.exports = { render, T_END };
