// «30 дней в лифте» — КОРОТКАЯ версия (крючок в первой секунде) (динамичный стиль). Библиотеки: challenge_lib.js, etazh10/art_lift.js
const _d2 = defs2; defs2 = () => _d2() + defsLift();
T_END = le(6) + 2.2;
KEY = [
  [/^(четыреста|миллионов|долларов|двести|сразу)/i, G],
  [/^(пятнадцатый|двадцать|девятый|тридцать|дней)/i, P.amber],
  [/^(десятый|десять|девять|кто-то|махал|выйдешь|закрыть|постучал|вышел)/i, P.red],
  [/^(лифт|лифте|двери|табло|коридоре)/i, P.cyan]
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


const STATIC = (txt, col, y = 330, fs = 92) => `<g transform="translate(540 ${y}) rotate(-4)"><rect x="${-txt.length * fs * 0.33 - 30}" y="${-fs * 0.85}" width="${txt.length * fs * 0.66 + 60}" height="${fs * 1.3}" rx="16" fill="#0d1218" opacity=".9" stroke="${col}" stroke-width="8"/>
  <text x="0" y="${fs * 0.15}" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="${fs}" fill="${col}">${txt}</text></g>`;
const FIRST = t => indicatorClose('10', { arrow: '▲', glow: 0.8 + 0.2 * Math.sin(t * 6) }) + redVig(0.5) + STATIC('В ДОМЕ 9 ЭТАЖЕЙ', '#e9eef5', 330, 86) + STATIC('ЛИФТ ПРИЕХАЛ НА 10-Й', P.red, 1400, 70);
SCENES = [];
// 0 · с первого кадра: табло «10» + текст (без анимации появления)
SCENES.push([0, (t, u) => cam(540, 860, 1.0 + 0.1 * u, FIRST(t), t, 0.5)]);
SHAKE.push([wt(0, 'десятый') - 0.1, 0.35, 18]);
// 1 · двери открылись: в коридоре кто-то стоит и машет
SCENES.push([ls(1) - 0.25, (t, u) => {
  const d = ramp(t, ls(1), 0.7), wv = ramp(t, wt(1, 'махал') - 0.2, 0.3);
  const s = liftIn(t, { light: 0, doors: d, floor: '10', beyond: corridor10(t, wv) }) + heroA(t, 540, 1780, 1.2, Object.assign({}, SIT, { eyes: 'wide', mouth: 'o', armR: [-150, 10] })) + spot(540, 1000, 650, 0.9);
  const z = ramp(t, wt(1, 'кто-то') - 0.3, 1.2);
  return cam(540, lerp(1150, 930, z), lerp(1.1, 3.0, z), s, t, 0.4) + redVig(0.4 * z);
}]);
// 2 · «выйдешь — 200 миллионов сразу»
SCENES.push([ls(2) - 0.25, (t, u) => {
  const tO = wt(2, 'выйдешь') - 0.2;
  let s = cam(540, 1000, 1.5, liftIn(t, { light: 0, doors: 1, floor: '10', beyond: corridor10(t, 1) }) + spot(540, 1000, 650, 0.9), t, 0.3);
  if (t > tO) { const n = Math.round(200 * ease((t - tO - 0.2) / 0.8)); s += stamp(t, tO, 'ВЫЙДЕШЬ —', P.red, 380, 90) + `<text x="540" y="560" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="104" fill="${G}" stroke="#05070d" stroke-width="12" paint-order="stroke">+$${n} 000 000</text>`; }
  return s + redVig(0.3);
}]);
SHAKE.push([wt(2, 'сразу') - 0.1, 0.25, 12]);
// 3 · контекст: челлендж 30 дней в лифте за 400 млн (быстрый монтаж)
SCENES.push([ls(3) - 0.25, (t, u) => {
  const tL = wt(3, 'тридцать') - 0.25, tM = wt(3, 'четыреста') - 0.2;
  let s;
  if (t < tL) s = liftIn(t, { light: 0, floor: '10' }) + heroA(t, 540, 1780, 1.2, Object.assign({}, SIT, { eyes: 'wide', armR: [-150, 10] })) + spot(540, 1150, 800, 1) + beam(600, 1350, 520, 300, 1);
  else s = liftIn(t, { light: 1, floor: '4' }) + heroA(t, 540, 1760, 1.15, { look: Math.sin(t * 5) * 5 }) + stamp(t, tL, '30 ДНЕЙ В ЛИФТЕ', P.red, 400, 80);
  s = cam(540, 1250, 1.15, s, t, 0.3) + progress(15, P.red);
  if (t > tM) { const n = Math.floor(400000000 * ease((t - tM) / 0.9)); s += MONEY('$' + n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ')); }
  return s;
}]);
// 4 · «закрыть двери» — палец, двери съезжаются перед фигурой
SCENES.push([ls(4) - 0.25, (t, u) => {
  const tP = wt(4, 'закрыть') - 0.2, p = ramp(t, tP, 0.2);
  if (t < tP + 0.45) return full(L.cab) + `<rect x="260" y="500" width="560" height="900" rx="30" fill="${L.metal}"/><circle cx="540" cy="950" r="190" fill="#2a2d33"/><circle cx="540" cy="950" r="${160 - 14 * p}" fill="${p > 0.5 ? P.amber : '#3e434c'}"/>
    <text x="540" y="985" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="110" fill="#141820">▶◀</text>
    <g transform="translate(${lerp(900, 640, ramp(t, tP - 0.35, 0.35))} ${lerp(1600, 1040, ramp(t, tP - 0.35, 0.35))}) rotate(-35)"><rect x="-34" y="0" width="68" height="360" rx="34" fill="${P.skin}"/><rect x="-80" y="250" width="160" height="460" rx="40" fill="#c8643a"/></g>`;
  const d = 1 - ramp(t, tP + 0.45, 0.6);
  return cam(540, 1000, 1.6, liftIn(t, { light: 0, doors: d, floor: '10', beyond: corridor10(t, 1) }) + spot(540, 1000, 650, 0.9), t, 0.3) + stamp(t, tP + 0.45, 'ЗАКРЫТЬ!', G, 400, 120);
}]);
SHAKE.push([wt(4, 'закрыть'), 0.2, 12]);
// 5 · день 29: снова «10» — стук снаружи
SCENES.push([ls(5) - 0.25, (t, u) => {
  const t0 = ls(5) - 0.25, tT = wt(5, 'загорелось') - 0.2, tK = wt(5, 'постучал') - 0.25;
  if (t < tT) return cam(540, 860, 1.05, indicatorClose(t < tT - 0.6 ? '9' : '10', { arrow: '▲' }), t, 0.4) + progress(29, P.red) + dayCard(t, t0 + 0.05, 'ДЕНЬ 29');
  const knock = t > tK ? Math.max(pulse((t - tK) % 0.6, 0, 0.12), pulse((t - tK) % 0.6, 0.18, 0.12)) : 0;
  let s = `<g transform="translate(${knock * 16} 0)">${liftIn(t, { light: 0, floor: '10' })}</g>` + face(t, { eyes: 'wide', mouth: 'o', sweat: 1 }, 540, 2400, 2.6) + spot(540, 900, 700, 0.85);
  if (t > tK) s += `<text x="${360 + 20 * knock}" y="900" font-family="Inter Display" font-weight="900" font-size="${120 + 40 * knock}" fill="#e9eef5" stroke="#05070d" stroke-width="12" paint-order="stroke" transform="rotate(-10 540 860)">ТУК-ТУК</text>`;
  return cam(540, 1000, 1.1, s, t, 0.3) + progress(29, P.red) + redVig(0.3 + 0.4 * knock);
}]);
for (let k = 0; k < 3; k++) SHAKE.push([wt(5, 'постучал') - 0.25 + k * 0.6, 0.15, 16]);
// 6 · «Ты бы вышел?» → петля к первому кадру
SCENES.push([ls(6) - 0.25, (t, u) => {
  if (t > T_END - 0.35) return cam(540, 860, 1.0, FIRST(t), t, 0.5);
  const btn = (y, label, col, t0) => { const b = bounceIn(t, t0); return b ? `<g transform="translate(540 ${y}) scale(${b})"><rect x="-330" y="-80" width="660" height="160" rx="36" fill="#0f1424" stroke="${col}" stroke-width="7"/>
    <text x="0" y="22" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="62" fill="${col}">${label}</text></g>` : ''; };
  return full('#111318') + stamp(t, ls(6) - 0.25, 'ТЫ БЫ ВЫШЕЛ?', P.red, 560, 110, -3) + btn(900, 'ВЫШЕЛ · $200 млн', P.red, ls(6)) + btn(1110, 'ТЕРПЕЛ · $400 млн', G, ls(6) + 0.25);
}]);
if (typeof module !== 'undefined') module.exports = { render, T_END };
