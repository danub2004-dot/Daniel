// «$1 000 000 за 1 ночь в морге» — короткий хоррор-челлендж. Библиотека: shorts/challenge_lib.js
T_END = le(6) + 2.2;
KEY = [
  [/^(миллион|долларов)/i, G],
  [/^(три|ноль|пять|десять|пятнадцать|ночи|утра)/i, P.amber],
  [/^(шевельнулась|постучали|изнутри|сама|ближе|рука|имя|остался)/i, P.red],
  [/^(простыней|простыни|морге|камеры|каталка|бирке|свет|правила)/i, P.cyan]
];
const TILE = '#3e4a46';
// ── морг: кафель, холодильные камеры, лампа дневного света
function morgue(t, o = {}) {
  const q = Object.assign({ light: 1, knock: 0, door: -1 }, o);
  let s = `<rect width="1080" height="1920" fill="${TILE}"/>`;
  for (let x = 0; x < 1080; x += 90) s += `<rect x="${x}" y="0" width="3" height="1400" fill="#2a3431"/>`;
  for (let y = 0; y < 1400; y += 90) s += `<rect x="0" y="${y}" width="1080" height="3" fill="#2a3431"/>`;
  // холодильные камеры 3×2
  s += `<rect x="150" y="430" width="780" height="560" fill="#2a2f33"/>`;
  for (let i = 0; i < 6; i++) {
    const x = 170 + (i % 3) * 256, y = 450 + Math.floor(i / 3) * 270, sh = q.door === i ? (hash(t * 40) - 0.5) * 16 * q.knock : 0;
    s += `<g transform="translate(${sh} 0)"><rect x="${x}" y="${y}" width="230" height="240" rx="8" fill="#8d939c"/><rect x="${x + 10}" y="${y + 10}" width="210" height="220" rx="6" fill="#a8aeb6"/>
      <rect x="${x + 150}" y="${y + 100}" width="50" height="16" rx="8" fill="#5a6070"/><rect x="${x + 20}" y="${y + 20}" width="60" height="30" rx="4" fill="#e8e1cf"/><text x="${x + 50}" y="${y + 43}" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="20" fill="#2a2620">${i + 1}</text></g>`;
  }
  // лампа
  s += `<rect x="340" y="150" width="400" height="30" rx="10" fill="${q.light > 0.4 ? '#eaffff' : '#4a5550'}"/><ellipse cx="540" cy="200" rx="${700}" ry="520" fill="#cfffff" opacity="${0.12 * q.light}"/>`;
  // пол
  s += `<rect y="1400" width="1080" height="520" fill="#232b29"/>`;
  for (let y = 1400, r = 0; y < 1920; y += 80, r++) for (let x = (r % 2) * 80; x < 1080; x += 160) s += `<rect x="${x}" y="${y}" width="80" height="80" fill="#1d2422"/>`;
  s += `<circle cx="540" cy="1700" r="30" fill="#141917"/><circle cx="540" cy="1700" r="18" fill="#0b0e0d"/>`;
  s += `<rect width="1080" height="1920" fill="#000" opacity="${0.55 * (1 - q.light)}"/>`;
  return s;
}
// ── каталка с телом под простынёй (низ колёс в (0,0))
function gurney(t, o = {}) {
  const q = Object.assign({ wiggle: 0, hand: 0, tag: 0 }, o);
  const w = q.wiggle * Math.sin(t * 18) * 10;
  let s = `<ellipse cx="0" cy="10" rx="340" ry="30" fill="#000" opacity=".35"/>`;
  [-260, 260].forEach(x => s += `<rect x="${x - 8}" y="-260" width="16" height="230" fill="#8d939c"/><circle cx="${x}" cy="-20" r="22" fill="#2a2d33"/><circle cx="${x}" cy="-20" r="9" fill="#8d939c"/>`);
  s += `<rect x="-330" y="-280" width="660" height="30" rx="8" fill="#a8aeb6"/>`;
  // тело под простынёй: голова слева, ступни справа
  s += `<path d="M-320,-280 Q-320,-370 -250,-380 Q-200,-430 -150,-380 Q-60,-370 40,${-360 + w} Q160,${-370 - w} 240,-350 Q260,-420 290,-400 Q300,-360 330,-340 L330,-280Z" fill="#dfe8ec"/>`;
  s += `<path d="M-300,-300 Q0,${-310 + w} 320,-300" stroke="#b8c6cc" stroke-width="6" fill="none"/><path d="M-320,-280 L-330,-180 L330,-180 L330,-280Z" fill="#cfd9de"/>`;
  // рука свисает из-под простыни
  if (q.hand > 0) {
    const L2 = 160 * q.hand;
    s += `<g transform="translate(-20 -200) rotate(${10 * Math.sin(t * 1.4) * q.hand})"><rect x="-18" y="0" width="36" height="${L2}" rx="18" fill="#b9c4bf"/><ellipse cx="0" cy="${L2 + 6}" rx="26" ry="22" fill="#b9c4bf"/>
      ${q.tag ? `<g transform="translate(26 ${L2 - 30}) rotate(14)"><line x1="0" y1="0" x2="20" y2="20" stroke="#ddd" stroke-width="3"/><rect x="14" y="16" width="130" height="80" rx="8" fill="#e8e1cf"/><circle cx="28" cy="32" r="6" fill="#2a2620"/><text x="84" y="50" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="22" fill="#2a2620">№ 7</text><text x="84" y="86" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="36" fill="#e2463f">ТЫ</text></g>` : ''}</g>`;
  }
  return s;
}
const clockPill = (txt, col = P.red) => pill(540, 150, txt, col, '#0d1218', 60);
const STATIC = (txt, col, y, fs) => `<g transform="translate(540 ${y}) rotate(-4)"><rect x="${-txt.length * fs * 0.33 - 30}" y="${-fs * 0.85}" width="${txt.length * fs * 0.66 + 60}" height="${fs * 1.3}" rx="16" fill="#0d1218" opacity=".9" stroke="${col}" stroke-width="8"/>
  <text x="0" y="${fs * 0.15}" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="${fs}" fill="${col}">${txt}</text></g>`;
const fl = t => (noise(t, 9) > 0.82 ? 0.35 : 1);
const FIRST = (t, wig = 0) => cam(540, 1250, 1.25, morgue(t, { light: fl(t) }) + at(540, 1700, 1.0, gurney(t, { wiggle: wig })), t, 0.4) + clockPill('03:00') + STATIC('$1 000 000', G, 380, 100) + STATIC('1 НОЧЬ В МОРГЕ', '#e9eef5', 520, 72);

SCENES = [];
// 0 · с первого кадра: каталка, 03:00, $1 000 000 — простыня шевелится
SCENES.push([0, (t, u) => FIRST(t, ramp(t, wt(0, 'шевельнулась') - 0.15, 0.2) * (1 - ramp(t, le(0) + 0.2, 0.3)))]);
SHAKE.push([wt(0, 'шевельнулась') - 0.1, 0.35, 14]);
// 1 · до утра, за миллион — лицо крупно, счётчик
SCENES.push([ls(1) - 0.25, (t, u) => {
  const tM = wt(1, 'миллион') - 0.2, n = Math.floor(1000000 * ease((t - tM) / 0.8));
  return full(TILE) + `<rect width="1080" height="1920" fill="#000" opacity=".3"/>` + face(t, { eyes: 'wide', mouth: 'line', look: -5, sweat: 0.5 }, 540, 2250, 3.2) +
    stamp(t, wt(1, 'утра') - 0.2, 'ДО УТРА', P.amber, 420, 110) + (t > tM ? MONEY(money(n)) : clockPill('03:01'));
}]);
// 2 · правила: не выходить, не включать свет, не поднимать простыни
SCENES.push([ls(2) - 0.25, (t, u) => {
  const rule = (i, w, txt, ic) => { const t0 = wt(2, w) - 0.25, b = bounceIn(t, t0); return b ? `<g transform="translate(540 ${640 + i * 250}) scale(${b})"><rect x="-430" y="-95" width="860" height="190" rx="30" fill="#0f1424" stroke="${P.red}" stroke-width="6"/>
    <g transform="translate(-330 0) scale(.75)">${ic}</g><g transform="translate(-330 0) scale(.75)">${XMARK}</g><text x="-200" y="22" font-family="Inter Display" font-weight="900" font-size="58" fill="#e9eef5">${txt}</text></g>` : ''; };
  const DOOR = `<rect x="-60" y="-100" width="120" height="200" rx="8" fill="#6a4a2e"/><circle cx="35" cy="0" r="10" fill="#c9b27a"/>`;
  const SHEET = `<path d="M-90,40 Q-90,-40 -40,-50 Q0,-90 40,-50 Q90,-40 90,40Z" fill="#dfe8ec"/>`;
  return full('#111318') + stamp(t, ls(2) - 0.25, 'ПРАВИЛА', P.amber, 400, 110) + rule(0, 'выходить', 'НЕ ВЫХОДИТЬ', DOOR) + rule(1, 'свет', 'НЕ ВКЛЮЧАТЬ СВЕТ', LAMP) + rule(2, 'поднимать', 'НЕ ПОДНИМАТЬ ПРОСТЫНИ', SHEET);
}]);
// 3 · 03:05 — стук из камеры, изнутри
SCENES.push([ls(3) - 0.25, (t, u) => {
  const t0 = ls(3) - 0.25, tK = wt(3, 'постучали') - 0.25, k = t > tK ? Math.max(pulse((t - tK) % 0.55, 0, 0.12), pulse((t - tK) % 0.55, 0.18, 0.12)) : 0;
  let s = cam(lerp(540, 683, ease(u * 1.5)), lerp(1250, 980, ease(u * 1.5)), lerp(1.1, 2.4, ease(u * 1.5)), morgue(t, { light: fl(t), door: 4, knock: k }) + at(540, 1700, 1.0, gurney(t)), t, 0.3);
  if (t > tK) s += `<text x="${300 + 20 * k}" y="1250" font-family="Inter Display" font-weight="900" font-size="${120 + 40 * k}" fill="#e9eef5" stroke="#05070d" stroke-width="12" paint-order="stroke" transform="rotate(-8 540 1200)">ТУК-ТУК</text>`;
  return s + clockPill('03:05') + stamp(t, wt(3, 'изнутри') - 0.15, 'ИЗНУТРИ', P.red, 420, 120) + dayCard(t, t0 + 0.02, '03:05', 'до утра 3 ч') + redVig(0.4 * k);
}]);
for (let i = 0; i < 4; i++) SHAKE.push([wt(3, 'постучали') - 0.25 + i * 0.55, 0.14, 14]);
// 4 · 03:10 — каталка сама едет ближе
SCENES.push([ls(4) - 0.25, (t, u) => {
  const t0 = ls(4) - 0.25, m = ramp(t, wt(4, 'отъехала') - 0.3, 1.4), sc = lerp(1.0, 1.55, m);
  const s = morgue(t, { light: fl(t) }) + at(lerp(540, 520, m), lerp(1700, 1900, m), sc, gurney(t)) + heroA(t, 930, 1980, 1.05, { eyes: 'wide', mouth: 'o', look: -7, head: -6, back: false });
  return cam(560, 1350, 1.15, s, t, 0.4) + clockPill('03:10') + (t > wt(4, 'метр') - 0.2 ? stamp(t, wt(4, 'метр') - 0.2, '+1 МЕТР БЛИЖЕ', P.red, 420, 90) : '') + dayCard(t, t0 + 0.02, '03:10', 'до утра 3 ч');
}]);
SHAKE.push([wt(4, 'отъехала') - 0.2, 1.2, 6]);
// 5 · 03:15 — рука из-под простыни, бирка с моим именем
SCENES.push([ls(5) - 0.25, (t, u) => {
  const t0 = ls(5) - 0.25, h = ramp(t, wt(5, 'выскользнула') - 0.3, 0.5), tg = t > wt(5, 'бирке') - 0.3, zt = ramp(t, wt(5, 'бирке') - 0.4, 0.8);
  let s = cam(lerp(540, 620, zt), lerp(1400, 1790, zt), lerp(1.3, 3.0, zt), morgue(t, { light: fl(t) * 0.8 }) + at(540, 1900, 1.55, gurney(t, { hand: h, tag: tg })), t, 0.3);
  return s + clockPill('03:15') + dayCard(t, t0 + 0.02, '03:15', 'до утра 3 ч') + redVig(0.5 * zt);
}]);
SHAKE.push([wt(5, 'выскользнула') - 0.2, 0.4, 18], [wt(5, 'имя') - 0.1, 0.4, 14]);
// 6 · «Ты бы остался до утра?» → петля к первому кадру
SCENES.push([ls(6) - 0.25, (t, u) => {
  if (t > T_END - 0.35) return FIRST(t, 0);
  const btn = (y, label, col, t0) => { const b = bounceIn(t, t0); return b ? `<g transform="translate(540 ${y}) scale(${b})"><rect x="-360" y="-80" width="720" height="160" rx="36" fill="#0f1424" stroke="${col}" stroke-width="7"/>
    <text x="0" y="22" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="58" fill="${col}">${label}</text></g>` : ''; };
  return full('#111318') + stamp(t, ls(6) - 0.25, 'ОСТАЛСЯ БЫ?', P.red, 560, 110, -3) + btn(900, 'ОСТАЛСЯ · $1 000 000', G, ls(6)) + btn(1110, 'УШЁЛ · $0', P.red, ls(6) + 0.25);
}]);
if (typeof module !== 'undefined') module.exports = { render, T_END };
