// «30 дней в лифте» — челлендж-шортс (динамичный стиль). Библиотеки: challenge_lib.js, etazh10/art_lift.js
const _d2 = defs2; defs2 = () => _d2() + defsLift();
T_END = le(14) + 1.6;
KEY = [
  [/^(четыреста|миллионов|рублей|долларов|двести|твои|сразу)/i, G],
  [/^(тридцать|тридцатый|шестой|одиннадцатый|пятнадцатый|двадцатый|двадцать|девятый|дней|три|метр|полметра|первом)/i, P.amber],
  [/^(десятый|десять|десятом|девять|свет|дёргается|стучит|машет|кто-то|закрыть|скрежет|выйдешь|вышел)/i, P.red],
  [/^(подушку|фонарик|карт|карты|люк|предмета|солнце|двери|лифте)/i, P.cyan]
];
ICON.pillow = `<rect x="-80" y="-46" width="160" height="92" rx="40" fill="#e8e1cf"/><path d="M-60,-20 Q0,0 60,-20" stroke="#c9c2b0" stroke-width="6" fill="none"/>`;
ICON.torch = `<rect x="-24" y="-20" width="48" height="110" rx="10" fill="#3a3f4c"/><path d="M-40,-60 L40,-60 L24,-20 L-24,-20Z" fill="#5a6070"/><ellipse cx="0" cy="-60" rx="40" ry="12" fill="#f2cf6b"/>`;
ICON.cards = [-30, 0, 30].map((x, i) => `<g transform="translate(${x} 0) rotate(${(i - 1) * 14})"><rect x="-40" y="-56" width="80" height="112" rx="10" fill="#fff" stroke="#c9c2b0" stroke-width="4"/><text x="0" y="16" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="44" fill="${i === 1 ? P.red : '#141820'}">${['♠', '♥', '♣'][i]}</text></g>`).join('');
CARD_KEYS = ['pillow', 'torch', 'cards'];
const SIT = { legL: 95, legL2: -150, legR: 85, legR2: -150, armL: [70, -60], armR: [-70, 60] };
// ── кабина изнутри: смотрим на двери
function liftIn(t, o = {}) {
  const q = Object.assign({ light: 1, doors: 0, floor: '', beyond: '', hatch: 0, food: 0, panel: 0 }, o);
  const bx0 = 330, bx1 = 750, by0 = 560, by1 = 1380;
  let s = `<rect width="1080" height="1920" fill="#1a140e"/>`;
  s += `<polygon points="0,0 1080,0 ${bx1},${by0} ${bx0},${by0}" fill="#2a2219"/>`;
  s += `<rect x="${540 - 90}" y="${200}" width="180" height="60" fill="#3e3a33"/>`;
  if (q.hatch) s += `<rect x="${540 - 80}" y="204" width="160" height="52" fill="#e8d9a8" opacity="${q.hatch}"/>`;
  s += `<rect x="${540 - 130}" y="${380}" width="260" height="22" rx="8" fill="${q.light > 0.3 ? '#fff0c0' : '#3a3428'}"/><circle cx="540" cy="390" r="${600}" fill="url(#gBulb)" opacity="${0.5 * q.light}"/>`;
  s += `<polygon points="0,0 ${bx0},${by0} ${bx0},${by1} 0,1920" fill="${L.cab}"/><polygon points="1080,0 ${bx1},${by0} ${bx1},${by1} 1080,1920" fill="${L.cabLt}"/>`;
  for (let i = 1; i < 6; i++) { const k = i / 6; s += `<line x1="${bx0 * k}" y1="${by0 * k}" x2="${bx0 * k}" y2="${1920 - (1920 - by1) * k}" stroke="#3e2f1f" stroke-width="4"/><line x1="${1080 - (1080 - bx1) * k}" y1="${by0 * k}" x2="${1080 - (1080 - bx1) * k}" y2="${1920 - (1920 - by1) * k}" stroke="#4e3f2c" stroke-width="4"/>`; }
  s += `<line x1="0" y1="1180" x2="${bx0}" y2="1060" stroke="#9aa0a8" stroke-width="16"/><line x1="1080" y1="1180" x2="${bx1}" y2="1060" stroke="#9aa0a8" stroke-width="16"/>`;
  // двери и то, что за ними
  s += `<rect x="${bx0}" y="${by0}" width="${bx1 - bx0}" height="${by1 - by0}" fill="${L.frame}"/>`;
  const dx0 = bx0 + 40, dx1 = bx1 - 40, dy0 = by0 + 100, lw = (dx1 - dx0) / 2;
  s += `<clipPath id="ldc"><rect x="${dx0}" y="${dy0}" width="${dx1 - dx0}" height="${by1 - dy0}"/></clipPath><g clip-path="url(#ldc)"><rect x="${dx0}" y="${dy0}" width="${dx1 - dx0}" height="${by1 - dy0}" fill="#05070d"/>${q.doors > 0 ? q.beyond : ''}
    <rect x="${dx0 - lw * q.doors}" y="${dy0}" width="${lw}" height="${by1 - dy0}" fill="${L.metal}"/><rect x="${dx0 + lw + lw * q.doors}" y="${dy0}" width="${lw}" height="${by1 - dy0}" fill="${L.metalLt}"/></g>`;
  s += `<rect x="${540 - 70}" y="${by0 + 20}" width="140" height="64" rx="8" fill="#08090c"/>${q.floor ? `<text x="540" y="${by0 + 72}" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="52" fill="${L.ten}">${q.floor}</text><circle cx="540" cy="${by0 + 52}" r="70" fill="url(#gTen)" opacity=".4"/>` : ''}`;
  // панель справа
  s += `<polygon points="${930},${900} ${980},${880} ${980},${1300} ${930},${1260}" fill="${L.metal}"/>`;
  for (let i = 0; i < 5; i++) s += `<circle cx="955" cy="${930 + i * 70}" r="14" fill="${q.panel === i + 1 ? P.amber : '#3e434c'}"/>`;
  s += `<polygon points="${bx0},${by1} ${bx1},${by1} 1080,1920 0,1920" fill="#2a241c"/>`;
  if (q.food) s += `<g transform="translate(540 ${lerp(230, 1250, q.food)})"><line x1="0" y1="-1100" x2="0" y2="-40" stroke="#222" stroke-width="4"/><path d="M-60,-40 L60,-40 L50,40 L-50,40Z" fill="#b08a54"/><circle cx="-20" cy="-50" r="22" fill="#e86a3a"/><circle cx="20" cy="-52" r="20" fill="#e8c35a"/></g>`;
  return s;
}
const beam = (x, y, tx, ty, k = 1) => `<polygon points="${x},${y} ${tx - 260},${ty} ${tx + 260},${ty}" fill="#fff2c0" opacity="${0.18 * k}"/>`;
const corridor10 = (t, wave = 1) => { const a = Math.sin(t * 5) * 30 * wave; return `<rect x="370" y="660" width="340" height="720" fill="#05070d"/><polygon points="370,660 710,660 600,900 480,900" fill="#0b0f1a"/><polygon points="370,1380 710,1380 600,1100 480,1100" fill="#0d1220"/>
  <rect x="480" y="900" width="120" height="200" fill="#0a0d16"/><g transform="translate(540 1180) scale(.36)">${breather({ op: 1, tilt: 8 })}</g>
  <g transform="translate(565 980) rotate(${-150 + a})"><rect x="-6" y="0" width="12" height="90" rx="6" fill="#05070d"/></g><circle cx="532" cy="890" r="4" fill="${L.ten}"/><circle cx="548" cy="890" r="4" fill="${L.ten}"/>`; };
const sunny = `<rect x="370" y="660" width="340" height="720" fill="#fff2c8"/><circle cx="540" cy="860" r="300" fill="#fff" opacity=".7"/>${[0, 1, 2, 3, 4, 5].map(i => `<line x1="540" y1="860" x2="${540 + 400 * Math.cos(i)}" y2="${860 + 400 * Math.sin(i)}" stroke="#ffe9a0" stroke-width="20" opacity=".6"/>`).join('')}`;

SCENES = [];
// 0 · $400 млн → условие → «30 ДНЕЙ В ЛИФТЕ»
SCENES.push([0, (t, u) => {
  const tL = wt(0, 'застрявшем') - 0.2;
  if (t < tL) { const n = Math.floor(400000000 * ease((t - 0.6) / 1.8));
    return full(CREAM) + moneyRain(t, 0.6) + face(t, { eyes: 'wide', mouth: 'o', look: (noise(t, 3) - 0.5) * 6 }, 540, 2250, 3.2) + MONEY(money(n)) + stamp(t, wt(0, 'четыреста') - 0.05, 'ЧЕТЫРЕСТА МИЛЛИОНОВ', G, 420, 64, -4) + stamp(t, wt(0, 'условие') - 0.15, 'УСЛОВИЕ', P.red, 1250, 100, 5); }
  const d = 1 - ramp(t, tL, 0.6);
  return liftIn(t, { doors: d, beyond: sunny, floor: '4' }) + heroA(t, 540, 1760, 1.15, { eyes: 'wide', mouth: 'o' }) + stamp(t, tL + 0.3, '30 ДНЕЙ В ЛИФТЕ', P.red, 380, 80);
}]);
SHAKE.push([wt(0, 'застрявшем') + 0.4, 0.4, 16]);
// 1 · метр на метр, еда через люк, три предмета
SCENES.push([ls(1) - 0.3, (t, u) => {
  const tF = wt(1, 'еду') - 0.3, f = clamp((t - tF) / 0.9);
  const s = liftIn(t, { hatch: ramp(t, tF - 0.2, 0.2), food: f * f * (1 - ramp(t, wt(1, 'только') - 0.2, 0.3)), floor: '4' }) + heroA(t, 540, 1760, 1.15, { look: f > 0 ? 0 : 4, head: f > 0 && f < 1 ? -10 : 0, mouth: f >= 1 ? 'smile' : 'line' });
  return cam(540, 1150, 1.0 + 0.06 * u, s, t, 0.3) + stamp(t, ls(1) - 0.1, '1 × 1 м', P.amber, 400, 110) + (t > wt(1, 'только') - 0.2 ? stamp(t, wt(1, 'только') - 0.2, 'ТОЛЬКО 3 ПРЕДМЕТА', P.cyan, 1300, 64, 4) : '');
}]);
// 2 · подушка, фонарик, карты
SCENES.push([ls(2) - 0.3, (t, u) => {
  const f = [ramp(t, wt(2, 'подушку') - 0.15, 0.35), ramp(t, wt(2, 'фонарик') - 0.15, 0.35), ramp(t, wt(2, 'карт') - 0.15, 0.35)];
  return cam(540, 860, 1.0 + 0.05 * u, full('#111318') + card(t, f) + heroA(t, 540, 2260, 1.7, { mouth: 'smile', look: [-5, 0, 5][f.filter(x => x > 0.5).length % 3] }), t, 0.3);
}]);
// 3 · дни 1–5: карты сам с собой, спит сидя
SCENES.push([ls(3) - 0.3, (t, u) => {
  const t0 = ls(3) - 0.3, tS = wt(3, 'спишь') - 0.2, sleep = t > tS;
  let s = liftIn(t, { floor: '4' }) + `<g transform="translate(540 1720) scale(1.7 1)">${ICON.pillow}</g>` + heroA(t, 540, 1780, 1.2, Object.assign({}, SIT, { eyes: sleep ? 'closed' : 'open', head: sleep ? 14 : 0, mouth: sleep ? 'line' : 'smile' }));
  if (!sleep) for (let i = 0; i < 4; i++) { const k = ((t * 1.4 + i * 0.25) % 1); s += `<g transform="translate(${lerp(420, 680, k)} ${1500 - 220 * Math.sin(k * Math.PI)}) rotate(${k * 360}) scale(.7)"><rect x="-40" y="-56" width="80" height="112" rx="10" fill="#fff" stroke="#c9c2b0" stroke-width="4"/><text x="0" y="16" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="44" fill="${i % 2 ? P.red : '#141820'}">${['♠', '♥', '♣', '♦'][i]}</text></g>`; }
  else s += ['Z', 'z', 'z'].map((z, i) => `<text x="${640 + i * 50}" y="${1250 - i * 60 - ((t * 60) % 40)}" font-family="Inter Display" font-weight="900" font-size="${70 - i * 12}" fill="#e9eef5" opacity=".8">${z}</text>`).join('');
  return cam(540, 1400, 1.25, s, t, 0.3) + progress(3, G) + dayCard(t, t0 + 0.05, 'ДНИ 1–5');
}]);
// 4 · день 6: гаснет свет → фонарик, скрежет тросов
SCENES.push([ls(4) - 0.3, (t, u) => {
  const t0 = ls(4) - 0.3, tOff = wt(4, 'гаснет') - 0.1, off = t > tOff + 0.5 || (t > tOff && Math.floor(t * 14) % 2), tT = wt(4, 'фонарик') - 0.3, tc = t > tT;
  let s = liftIn(t, { light: off ? 0 : 1, floor: '4' }) + heroA(t, 540, 1780, 1.2, Object.assign({}, SIT, { eyes: 'wide', look: tc ? -4 : 0, head: tc ? -8 : 0, armR: tc ? [-150, 10] : [-70, 60] }));
  if (off) s += spot(540, tc ? 1150 : 1300, tc ? 800 : 450, 1);
  if (tc) s += beam(600, 1350, 520, 300, 1);
  if (t > wt(4, 'скрежет') - 0.2) s += `<text x="${300 + (hash(t * 30) - 0.5) * 30}" y="300" font-family="Inter Display" font-weight="900" font-size="100" fill="#e9eef5" transform="rotate(-8 500 300)">СКРРРЖ</text>`;
  return cam(540, 1300, 1.2, s, t, 0.3) + progress(6, P.amber) + dayCard(t, t0 + 0.05, 'ДЕНЬ 6');
}]);
SHAKE.push([wt(4, 'скрежет') - 0.1, 1.2, 8]);
// 5 · день 11: лифт дёргается вниз на полметра
SCENES.push([ls(5) - 0.3, (t, u) => {
  const t0 = ls(5) - 0.3, tJ = wt(5, 'дёргается') - 0.2, drop = ramp(t, tJ, 0.12) * 90;
  let s = `<g transform="translate(0 ${drop})">${liftIn(t, { light: 0, floor: '4' })}${heroA(t, 540, 1780, 1.2, Object.assign({}, SIT, { eyes: 'wide', mouth: t > tJ ? 'o' : 'line', armR: [-150, 10] }))}${beam(600, 1350, 520, 300, 1)}</g>` + spot(540, 1150, 800, 1);
  if (t > wt(5, 'сердце') - 0.3) { const b = Math.max(pulse((t * 1.6) % 1, 0, 0.2), pulse((t * 1.6) % 1, 0.25, 0.2)); s += `<g transform="translate(540 600) scale(${1 + 0.3 * b})"><path d="M0,70 C-140,-30 -70,-140 0,-70 C70,-140 140,-30 0,70Z" fill="${P.red}"/></g>`; }
  return cam(540, 1300, 1.2, s, t, 0.3) + (t > tJ ? stamp(t, tJ + 0.1, '−0,5 м', P.red, 420, 120, -8) : '') + progress(11, '#f08a3a') + dayCard(t, t0 + 0.05, 'ДЕНЬ 11');
}]);
SHAKE.push([wt(5, 'дёргается') - 0.15, 0.6, 30]);
// 6 · день 15: едет вверх сам: 7… 8… 9… 10 — «в доме 9 этажей»
SCENES.push([ls(6) - 0.3, (t, u) => {
  const t0 = ls(6) - 0.3, t9 = wt(6, 'девятый') - 0.2, t10 = wt(6, 'десятый') - 0.2;
  const n = t < t9 ? String(Math.min(8, 5 + Math.floor((t - t0 - 0.9) * 1.6))) : t < t10 ? '9' : '10';
  const s = indicatorClose(n, { arrow: '▲', glow: t > t10 ? 1 : 0.5 });
  return cam(540, 860, 1.05 + 0.1 * u, s, t, 0.4) + (t > t10 ? redVig(0.6) : '') + (t > wt(6, 'хотя') - 0.2 ? stamp(t, wt(6, 'хотя') - 0.2, 'В ДОМЕ 9 ЭТАЖЕЙ', P.red, 1350, 74, 4) : '') + progress(15, P.red) + dayCard(t, t0 + 0.05, 'ДЕНЬ 15');
}]);
SHAKE.push([wt(6, 'десятый') - 0.15, 0.4, 16]);
// 7 · двери открываются: «выйдешь здесь — 200 млн сразу»
SCENES.push([ls(7) - 0.3, (t, u) => {
  const d = ramp(t, ls(7), 1.0), tO = wt(7, 'выйдешь') - 0.2;
  let s = liftIn(t, { light: 0, doors: d, floor: '10', beyond: corridor10(t, 0) }) + heroA(t, 540, 1780, 1.2, Object.assign({}, SIT, { eyes: 'wide', mouth: 'o', armR: [-150, 10] })) + spot(540, 1000, 650, 0.9);
  s = cam(540, 1150, 1.1, s, t, 0.3);
  if (t > tO) { const n = Math.round(200 * ease((t - tO - 0.2) / 0.8)); s += stamp(t, tO, 'ВЫЙДИ ЗДЕСЬ', P.red, 380, 90) + `<text x="540" y="560" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="100" fill="${G}" stroke="#05070d" stroke-width="12" paint-order="stroke">+$${n} 000 000</text>`; }
  return s + progress(15, P.red);
}]);
// 8 · в коридоре кто-то стоит и машет
SCENES.push([ls(8) - 0.3, (t, u) => {
  const s = liftIn(t, { light: 0, doors: 1, floor: '10', beyond: corridor10(t, ramp(t, wt(8, 'машет') - 0.2, 0.3)) }) + `<rect width="1080" height="1920" fill="#05070d" opacity=".3"/>`;
  return cam(540, lerp(1050, 920, ease(u)), lerp(1.6, 3.2, ease(u)), s, t, 0.4) + redVig(0.4);
}]);
// 9 · жмёшь «закрыть двери»
SCENES.push([ls(9) - 0.3, (t, u) => {
  const tP = wt(9, 'закрыть') - 0.2, p = ramp(t, tP, 0.2);
  const s = full(L.cab) + `<rect x="260" y="500" width="560" height="900" rx="30" fill="${L.metal}"/><circle cx="540" cy="950" r="190" fill="#2a2d33"/><circle cx="540" cy="950" r="${160 - 14 * p}" fill="${p > 0.5 ? P.amber : '#3e434c'}"/>
    <text x="540" y="985" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="110" fill="#141820">▶◀</text>
    <g transform="translate(${lerp(900, 640, ramp(t, tP - 0.4, 0.4))} ${lerp(1600, 1040, ramp(t, tP - 0.4, 0.4))}) rotate(-35)"><rect x="-34" y="0" width="68" height="360" rx="34" fill="${P.skin}"/><rect x="-80" y="250" width="160" height="460" rx="40" fill="#c8643a"/></g>`;
  return cam(540, 960, 1.0 + 0.1 * u, s, t, 0.4) + stamp(t, tP + 0.2, 'ЗАКРЫТЬ!', G, 400, 120);
}]);
SHAKE.push([wt(9, 'закрыть'), 0.2, 12]);
// 10 · день 20: фонарик мигает, карты наизусть
SCENES.push([ls(10) - 0.3, (t, u) => {
  const t0 = ls(10) - 0.3, fl = Math.floor(t * 9) % 3 ? 1 : 0.2;
  let s = liftIn(t, { light: 0, floor: '4' }) + heroA(t, 540, 1780, 1.2, Object.assign({}, SIT, { mouth: 'sad', armR: [-150, 10], look: Math.sin(t * 3) * 4 })) + spot(540, 1150, 800 * fl, 1) + beam(600, 1350, 520, 300, fl);
  s = cam(540, 1300, 1.2, s, t, 0.3);
  return s + (t > wt(10, 'наизусть') - 0.3 ? stamp(t, wt(10, 'наизусть') - 0.3, '52 / 52', P.cyan, 520, 100, 6) : '') + progress(20, P.red) + dayCard(t, t0 + 0.05, 'ДЕНЬ 20');
}]);
// 11 · день 29: снова «10», стук в двери снаружи
SCENES.push([ls(11) - 0.3, (t, u) => {
  const t0 = ls(11) - 0.3, tK = wt(11, 'стучит') - 0.2, knock = t > tK ? Math.max(pulse((t - tK) % 0.7, 0, 0.12), pulse((t - tK) % 0.7, 0.2, 0.12)) : 0;
  let s = `<g transform="translate(${knock * 14} 0)">${liftIn(t, { light: 0, floor: '10' })}</g>` + face(t, { eyes: 'wide', mouth: 'o', sweat: 1, look: 0 }, 540, 2400, 2.6) + spot(540, 900, 700, 0.85);
  if (t > tK) s += `<text x="${380 + 20 * knock}" y="900" font-family="Inter Display" font-weight="900" font-size="${110 + 40 * knock}" fill="#e9eef5" stroke="#05070d" stroke-width="12" paint-order="stroke" transform="rotate(-10 540 860)">ТУК-ТУК</text>`;
  return cam(540, 1000, 1.1, s, t, 0.3) + progress(29, P.red) + dayCard(t, t0 + 0.05, 'ДЕНЬ 29') + redVig(0.3 + 0.4 * knock);
}]);
for (let k = 0; k < 4; k++) SHAKE.push([wt(11, 'стучит') - 0.2 + k * 0.7, 0.15, 14]);
// 12 · день 30: дзынь — первый этаж — солнце, выбегаешь
SCENES.push([ls(12) - 0.3, (t, u) => {
  const t0 = ls(12) - 0.3, tD = wt(12, 'дзынь') - 0.1, d = ramp(t, wt(12, 'двери') - 0.1, 1.0), run = ramp(t, wt(12, 'солнце') - 0.4, 1.2), sw = run > 0 && run < 1 ? Math.sin(t * 9) * 18 : 0;
  const s = liftIn(t, { light: 1, doors: d, floor: '1', beyond: sunny }) + heroA(t, 540, lerp(1780, 1350, run), lerp(1.2, 0.6, run), { back: run > 0, legL: sw, legR: -sw, armL: [-sw, 0], armR: [sw, 0], eyes: 'wide', mouth: 'smile' }) + full('#fff6d8', 0.5 * d * (1 - run));
  return cam(540, 1200, 1.15, s, t, 0.3) + stamp(t, tD, 'ДЗЫНЬ!', P.amber, 400, 120) + progress(30, G) + dayCard(t, t0 + 0.05, 'ДЕНЬ 30');
}]);
// 13 · $400 млн — твои!
SCENES.push([ls(13) - 0.3, (t, u) => {
  const j = Math.abs(Math.sin(t * 7)) * 60;
  return full(CREAM) + moneyRain(t, 1) + moneyRain(t + 3.3, 1) + heroA(t, 540, 1750 - j, 2.2, { mouth: 'smile', armL: [150 + 15 * Math.sin(t * 14), -20], armR: [-150 - 15 * Math.sin(t * 14), 20] }) + MONEY('$400 000 000 ✓') + stamp(t, ls(13) - 0.1, 'ТВОИ!', G, 420, 130, -6);
}]);
// 14 · вопросы зрителю
SCENES.push([ls(14) - 0.3, (t, u) => {
  const k2 = ramp(t, wt(14, 'какие') - 0.2, 0.3);
  const btn = (y, label, col, t0) => { const b = bounceIn(t, t0); return b ? `<g transform="translate(540 ${y}) scale(${b})"><rect x="-330" y="-70" width="660" height="140" rx="34" fill="#0f1424" stroke="${col}" stroke-width="6"/>
    <text x="0" y="18" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="50" fill="${col}">${label}</text></g>` : ''; };
  let s = full('#111318') + stamp(t, ls(14) - 0.3, 'ВЫШЕЛ БЫ НА 10-М?', P.red, 440, 78, -3) + btn(680, 'ВЫШЕЛ · $200 млн', P.red, ls(14) + 0.3) + btn(860, 'ТЕРПЕЛ · $400 млн', G, ls(14) + 0.6);
  if (k2 > 0) s += `<g opacity="${k2}"><text x="540" y="1080" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="60" fill="#e9eef5">А какие 3 предмета взял бы ты?</text>
    ${[0, 1, 2].map(i => `<g transform="translate(${280 + i * 260} 1270) scale(${bounceIn(t, wt(14, 'какие') + i * 0.15)})"><rect x="-110" y="-130" width="220" height="260" rx="24" fill="none" stroke="#5a6070" stroke-width="6" stroke-dasharray="18 12"/><text x="0" y="40" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="100" fill="#5a6070">?</text></g>`).join('')}</g>`;
  return s;
}]);
if (typeof module !== 'undefined') module.exports = { render, T_END };
