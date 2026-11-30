// «30 дней без света» — челлендж-шортс. render(t) из common/lib.js
T_END = le(14) + 1.6;
KEY = [
  [/^(триста|миллионов|рублей|долларов|награда|минус|твои)/i, '#7fe08a'],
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
    s += f > 0 ? `<g transform="translate(${x} 850) scale(${0.6 + 0.6 * f + 0.35 * Math.sin(f * Math.PI)})" opacity="${f}">${ICON[k]}</g>` : `<text x="${x}" y="880" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="110" fill="#5a6070">?</text>`;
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



// ═════════ ДИНАМИКА: рывки камеры на ключевых словах, переходы-зумы, тряска, вспышки ═════════
const NAVY = '#050a1a';
const PUNCH = WL.filter(w => keyColor(w.w)).map(w => w.s);
const SHAKE = [];   // [t0, длительность, амплитуда]
function render(t) {
  let si = 0; while (si < SCENES.length - 1 && t >= SCENES[si + 1][0]) si++;
  const a = SCENES[si][0], b = si < SCENES.length - 1 ? SCENES[si + 1][0] : T_END, u = clamp((t - a) / (b - a));
  const s = SCENES[si][1](t, u);
  let z = 1; for (const p of PUNCH) if (t >= p && t < p + 0.6) z += 0.05 * Math.exp(-(t - p) / 0.13);
  const dt = t - a; if (si > 0 && dt < 0.28) z += 0.16 * (1 - ease(dt / 0.28));
  let sx = 0, sy = 0; for (const [t0, d, amp] of SHAKE) if (t >= t0 && t < t0 + d) { const k = 1 - (t - t0) / d; sx += (hash(t * 97) - 0.5) * 2 * amp * k; sy += (hash(t * 53 + 7) - 0.5) * 2 * amp * k; }
  const flash = si > 0 && dt < 0.09 ? 0.4 * (1 - dt / 0.09) : 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${defs()}${defs2()}${EXTRA_DEFS()}
    <rect width="1080" height="1920" fill="#000"/><g transform="translate(${540 + sx} ${960 + sy}) scale(${z}) translate(-540 -960)">${s}</g>
    <rect width="1080" height="1920" fill="url(#gVig)" opacity=".7"/>${flash ? `<rect width="1080" height="1920" fill="#fff" opacity="${flash}"/>` : ''}${subs(t)}</svg>`;
}
// ── свет-пятно в темноте (синяя ночь)
function spot(cx, cy, r, k = 1, id = 'sp') {
  return `<defs><radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${NAVY}" stop-opacity="${0.1 * k}"/><stop offset=".5" stop-color="${NAVY}" stop-opacity="${0.55 * k}"/><stop offset="1" stop-color="${NAVY}" stop-opacity="${0.97 * k}"/></radialGradient></defs>
    <rect x="-2000" y="-2000" width="5080" height="5920" fill="url(#${id})"/><rect x="-2000" y="-2000" width="5080" height="5920" fill="#3a5cff" opacity="${0.06 * k}"/>`;
}
// ── живой герой: дыхание, моргание
function heroA(t, x, y, s, p = {}, r = 0) {
  const br = Math.sin(t * 2.4) * 0.014, q = Object.assign({}, p);
  if ((t % 3.3) < 0.12 && (!q.eyes || q.eyes === 'open')) q.eyes = 'closed';
  return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s} ${s * (1 + br)})">${hero(q)}</g>`;
}
// ── чужие глаза в темноте
function eyes2(x, y, s, open = 1, look = 0, col = '#e9eef5') {
  return `<g transform="translate(${x} ${y}) scale(${s} ${s * Math.max(0.05, open)})"><ellipse cx="-30" cy="0" rx="20" ry="24" fill="${col}"/><ellipse cx="30" cy="0" rx="20" ry="24" fill="${col}"/>
    <circle cx="${-30 + look}" cy="2" r="9" fill="#000"/><circle cx="${30 + look}" cy="2" r="9" fill="#000"/></g><circle cx="${x}" cy="${y}" r="${120 * s}" fill="url(#gCyan)" opacity="${0.25 * open}"/>`;
}
// ── плашка дня: влетает на весь экран и улетает
function dayCard(t, t0, big, small = 'из 30') {
  const k = (t - t0) / 0.85; if (k < 0 || k > 1) return '';
  const sc = k < 0.25 ? 0.3 + 0.95 * ease(k / 0.25) : k < 0.4 ? 1.25 - 0.25 * ease((k - 0.25) / 0.15) : 1;
  const op = k > 0.8 ? 1 - (k - 0.8) / 0.2 : 1;
  return `<g opacity="${op}"><rect width="1080" height="1920" fill="#000" opacity=".55"/><g transform="translate(540 900) scale(${sc}) rotate(${-4 + 4 * ease(k / 0.4)})">
    <rect x="-360" y="-200" width="720" height="380" rx="40" fill="#0f1424" stroke="${P.amber}" stroke-width="10"/>
    <text x="0" y="40" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="170" fill="${P.amber}">${big}</text>
    <text x="0" y="130" text-anchor="middle" font-family="Inter Display" font-weight="800" font-size="56" fill="#9fb0c6">${small}</text></g></g>`;
}
// ── полоса прогресса сверху
function progress(day, col = P.amber) {
  return `<g transform="translate(140 110)"><rect width="800" height="26" rx="13" fill="#0d1218" stroke="#2c3440" stroke-width="3"/><rect width="${800 * day / 30}" height="26" rx="13" fill="${col}"/>
    <text x="400" y="80" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="44" fill="#e9eef5" stroke="#05070d" stroke-width="10" paint-order="stroke">ДЕНЬ ${day} / 30</text></g>`;
}
// ── штамп: влетает с ударом
function stamp(t, t0, text, col, y = 400, fs = 90, rot = -6) {
  const k = (t - t0) / 0.18; if (k < 0) return '';
  const sc = k < 1 ? 2.6 - 1.6 * ease(k) : 1;
  return `<g transform="translate(540 ${y}) rotate(${rot}) scale(${sc})" opacity="${Math.min(1, k * 2)}"><rect x="${-text.length * fs * 0.33 - 30}" y="${-fs * 0.85}" width="${text.length * fs * 0.66 + 60}" height="${fs * 1.3}" rx="16" fill="#0d1218" opacity=".9" stroke="${col}" stroke-width="8"/>
    <text x="0" y="${fs * 0.15}" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="${fs}" fill="${col}">${text}</text></g>`;
}
const money = n => '$' + n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ');
const bounceIn = (t, t0, d = 0.35) => { const k = clamp((t - t0) / d); return k <= 0 ? 0 : 0.6 + 0.4 * k + 0.35 * Math.sin(k * Math.PI); };
const pop = (t, t0, ic, x, y, s0 = 1, r = 0) => { const b = bounceIn(t, t0); return b ? `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s0 * b})">${ic}</g>` : ''; };
const XMARK = `<line x1="-110" y1="-110" x2="110" y2="110" stroke="${P.red}" stroke-width="26" stroke-linecap="round"/><line x1="110" y1="-110" x2="-110" y2="110" stroke="${P.red}" stroke-width="26" stroke-linecap="round"/>`;
const LAMP = `<circle cy="-10" r="56" fill="#f2cf6b"/><rect x="-24" y="40" width="48" height="40" rx="6" fill="#8d939c"/>`;
const PHONE_I = `<rect x="-46" y="-80" width="92" height="160" rx="16" fill="#22252c"/><rect x="-36" y="-64" width="72" height="120" rx="6" fill="${P.cyan}"/>`;
const FIRE = `<path d="M0,70 Q-60,20 -20,-30 Q-10,10 10,-70 Q60,-10 40,40 Q30,70 0,70Z" fill="#f08a3a"/><path d="M0,60 Q-26,30 -6,0 Q0,20 14,-20 Q34,20 20,50Z" fill="#f2cf6b"/>`;
const SWITCH = on => `<rect x="-70" y="-110" width="140" height="220" rx="18" fill="#d8d2c0"/><rect x="-30" y="${on ? -70 : -10}" width="60" height="80" rx="10" fill="${on ? '#7fe08a' : '#8a8378'}"/>`;
const breathW = (x, y, k, t, s = 1) => [0, 1, 2].map(i => `<path d="M${x + i * 30 * s},${y - i * 12 * s} q${(34 + i * 9) * s},${(56 + i * 12) * s} 0,${(112 + i * 24) * s}" stroke="#cfe6ff" stroke-width="${7 * s}" fill="none" opacity="${k * (0.75 - i * 0.2) * (0.5 + 0.5 * Math.sin(t * 3.5))}"/>`).join('');
const DARKROOM = t => room(t, { lamp: 0 });
const face = (t, p = {}, x = 540, y = 2200, s = 3.4) => heroA(t, x, y, s, p);

SCENES = [];
// 0 · $300 млн (крупно лицо, счётчик, деньги) → «условие» → щелчок выключателя → темнота, только глаза
SCENES.push([0, (t, u) => {
  const tC = wt(0, 'условие') - 0.15, tD = wt(0, 'темноте') - 0.35;
  if (t < tC) {
    const n = Math.floor(300000000 * ease((t - 0.6) / 1.8));
    return full(CREAM) + moneyRain(t, 0.6) + face(t, { eyes: 'wide', mouth: 'o', look: (noise(t, 3) - 0.5) * 6 }, 540, 2250, 3.2) + MONEY(money(n)) + stamp(t, wt(0, 'триста') - 0.05, 'ТРИСТА МИЛЛИОНОВ', G, 420, 70, -4);
  }
  if (t < tD) return full('#111318') + stamp(t, tC, 'УСЛОВИЕ', P.red, 600, 120) + pop(t, tC + 0.6, SWITCH(true), 540, 1150, 1.6);
  const off = t > tD + 0.25;
  return full(off ? NAVY : '#111318') + (off ? eyes2(540, 900, 3.2, t % 2.8 < 0.1 ? 0.1 : 1, (noise(t, 2) - 0.5) * 30) + stamp(t, tD + 0.4, '30 ДНЕЙ В ТЕМНОТЕ', '#f2cf6b', 400, 70) : `<g transform="translate(540 1150) scale(1.6)">${SWITCH(false)}</g>`);
}]);
SHAKE.push([wt(0, 'темноте') - 0.1, 0.35, 18]);
// 1 · запреты: лампа, телефон, огонь — крестики с ударом
SCENES.push([ls(1) - 0.3, (t, u) => {
  let s = full('#111318');
  [['ламп', LAMP, 220], ['телефона', PHONE_I, 540], ['искры', FIRE, 860]].forEach(([w, ic, x]) => {
    const t0 = wt(1, w) - 0.2; s += pop(t, t0, ic, x, 820, 1.5) + pop(t, t0 + 0.25, XMARK, x, 820, 1);
  });
  return s + stamp(t, wt(1, 'три') - 0.1, 'ВСЕГО 3 ПРЕДМЕТА', P.amber, 1250, 80, 4);
}]);
for (const w of ['ламп', 'телефона', 'искры']) SHAKE.push([wt(1, w) + 0.05, 0.2, 10]);
// 2 · выбор: одеяло, часы, плеер — прыгают в слоты
SCENES.push([ls(2) - 0.3, (t, u) => {
  const f = [ramp(t, wt(2, 'одеяло') - 0.15, 0.35), ramp(t, wt(2, 'часы') - 0.15, 0.35), ramp(t, wt(2, 'плеер') - 0.15, 0.35)];
  return cam(540, 860, 1.0 + 0.05 * u, full('#111318') + card(t, f) + heroA(t, 540, 2260, 1.7, { mouth: 'smile', look: [-5, 0, 5][f.filter(x => x > 0.5).length % 3] }), t, 0.3);
}]);
// 3 · дни 1–6: сидит на одеяле, еда из ниши, часы тикают
SCENES.push([ls(3) - 0.3, (t, u) => {
  const t0 = ls(3) - 0.3, tF = wt(3, 'еду') - 0.2, tC = wt(3, 'считаешь') - 0.3;
  let s;
  if (t < tC) {
    const tray = ramp(t, tF, 0.6);
    s = DARKROOM(t) + `<rect x="760" y="1360" width="200" height="90" fill="#f2cf6b" opacity="${0.6 * tray}"/><g transform="translate(${lerp(980, 860, tray)} 1410)"><rect x="-70" y="-30" width="140" height="50" rx="8" fill="#b08a54"/><circle cx="-20" cy="-36" r="18" fill="#e8d0a0"/></g>`;
    s += `<g transform="translate(470 1610) scale(2.2 1.1)">${ICON.blanket}</g>` + heroA(t, 470, 1700, 1.15, { legL: 95, legL2: -150, legR: 85, legR2: -150, armL: [70, -60], armR: [-70, 60], look: tray > 0.1 ? 5 : 0, mouth: tray > 0.5 ? 'smile' : 'line' });
    s = cam(600, 1350, 1.35, s + spot(560, 1350, 650), t, 0.4);
  } else {
    const sec = (t - tC) * 6, ang = sec * 6;
    s = full(NAVY) + `<g transform="translate(540 860) scale(4)">${ICON.clock.replace('x2="0" y2="-40"', `x2="${40 * Math.sin(ang * Math.PI / 180)}" y2="${-40 * Math.cos(ang * Math.PI / 180)}"`)}</g>`;
    if (Math.floor(t * 2) % 2) s += `<text x="${700 + 40 * Math.sin(t)}" y="560" font-family="Inter Display" font-weight="900" font-size="90" fill="#e9eef5" transform="rotate(10 760 540)">ТИК</text>`;
    else s += `<text x="160" y="1300" font-family="Inter Display" font-weight="900" font-size="90" fill="#9fb0c6" transform="rotate(-8 220 1280)">ТАК</text>`;
  }
  return s + progress(3) + dayCard(t, t0 + 0.05, 'ДНИ 1–6', 'из 30');
}]);
// 4 · день 7: глаза бегают, цветные пятна кружат, силуэт за спиной
SCENES.push([ls(4) - 0.3, (t, u) => {
  const t0 = ls(4) - 0.3, tS = wt(4, 'цветные') - 0.3, tSil = wt(4, 'силуэты') - 0.2;
  let s = full(NAVY);
  const k = ramp(t, tS, 0.4);
  for (let i = 0; i < 9; i++) { const a = t * 1.3 + i * 0.7, R = 260 + 120 * Math.sin(i); s += `<circle cx="${540 + R * Math.cos(a)}" cy="${900 + R * 1.4 * Math.sin(a)}" r="${70 + 50 * hash(i)}" fill="${['#e2463f', '#7fdcff', '#e8a33d', '#7fe08a', '#b07fe0'][i % 5]}" opacity="${0.35 * k}"/>`; }
  const turn = t > tSil + 0.5;
  s += face(t, { eyes: 'wide', look: turn ? -7 : 7 * Math.sin(t * 7), head: turn ? -10 : 0, mouth: turn ? 'o' : 'line' }) + spot(540, 900, 700, 0.9);
  if (t > tSil) s += `<g opacity="${0.5 * (Math.floor(t * 10) % 3 ? 1 : 0.2)}">${at(160, 1750, 1.6, breather({ tilt: 12 }))}</g>`;
  return s + progress(7) + dayCard(t, t0 + 0.05, 'ДЕНЬ 7');
}]);
SHAKE.push([wt(4, 'силуэты') - 0.1, 0.4, 14]);
// 5 · день 12: батарея плеера тает до 0% → тишина, бьётся сердце
SCENES.push([ls(5) - 0.3, (t, u) => {
  const t0 = ls(5) - 0.3, tOff = wt(5, 'садится'), tH = wt(5, 'наступает') - 0.2;
  if (t < tH) {
    const pct = Math.max(0, Math.round(lerp(9, 0, clamp((t - t0 - 0.6) / (tOff - t0 - 0.4)))));
    return full('#0b0d12') + `<g transform="translate(540 820) scale(3)">${ICON.player}</g><g transform="translate(340 1260)"><rect width="400" height="120" rx="20" fill="none" stroke="${P.red}" stroke-width="10"/><rect x="400" y="35" width="24" height="50" rx="6" fill="${P.red}"/>
      <rect x="14" y="14" width="${372 * pct / 100 * 10}" height="92" rx="10" fill="${P.red}"/><text x="200" y="210" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="80" fill="${P.red}">${pct}%</text></g>` + progress(12) + dayCard(t, t0 + 0.05, 'ДЕНЬ 12');
  }
  const b = Math.max(pulse((t * 1.15) % 1, 0, 0.22), pulse((t * 1.15) % 1, 0.28, 0.22));
  return `<g transform="translate(540 960) scale(${1 + 0.03 * b}) translate(-540 -960)">${full(NAVY)}${face(t, { eyes: 'wide', mouth: 'line', sweat: 0.6 })}${spot(540, 900, 650, 0.85)}</g>` +
    `<g transform="translate(540 330) scale(${1 + 0.25 * b})"><path d="M0,70 C-140,-30 -70,-140 0,-70 C70,-140 140,-30 0,70Z" fill="${P.red}"/></g>` + redVig(0.5 * b) + progress(12);
}]);
// 6 · день 15: дыхание — не своё — совсем рядом (открываются вторые глаза)
SCENES.push([ls(6) - 0.3, (t, u) => {
  const t0 = ls(6) - 0.3, tB = wt(6, 'дыхание') - 0.2, tN = wt(6, 'рядом') - 0.25;
  let s = full(NAVY);
  if (t < tN) s += cam(560, 1300, 1.3, DARKROOM(t) + heroA(t, 520, 1700, 1.1, { eyes: 'wide', look: t > tB ? 6 : 0, head: t > tB ? 8 : 0 }) + breathW(lerp(900, 700, ramp(t, tB, 2)), 1200, ramp(t, tB, 0.4), t) + spot(560, 1300, 520), t, 0.4);
  else { const o = ramp(t, tN, 0.35); s += face(t, { eyes: 'wide', mouth: 'o', look: 8, head: 4 }, 430, 2200, 3.0) + spot(480, 900, 620, 0.85) + eyes2(830, 700, 2.3, o, -18) + breathW(700, 760, 1, t, 1.3); }
  return s + progress(15, P.red) + dayCard(t, t0 + 0.05, 'ДЕНЬ 15') + redVig(t > tN ? 0.5 : 0);
}]);
SHAKE.push([wt(6, 'рядом') - 0.2, 0.5, 22]);
// 7 · динамик: «включить свет на 10 секунд?» → 300 млн тают до 200
SCENES.push([ls(7) - 0.3, (t, u) => {
  const tQ = wt(7, 'включить') - 0.15, tM = wt(7, 'минус') - 0.15;
  let s = full('#06070b') + `<g transform="translate(540 520) scale(1.6)"><rect x="-120" y="-80" width="240" height="160" rx="20" fill="#22252c"/>${[0, 1, 2, 3, 4].map(i => `<line x1="-80" y1="${-50 + i * 25}" x2="80" y2="${-50 + i * 25}" stroke="#0d0e12" stroke-width="10"/>`).join('')}</g>`;
  s += [0, 1, 2, 3].map(i => `<path d="M${780 + i * 50},${430 - i * 20} q50,90 0,180" stroke="${P.cyan}" stroke-width="10" fill="none" opacity="${0.7 * Math.abs(Math.sin(t * 7 + i))}"/><path d="M${300 - i * 50},${430 - i * 20} q-50,90 0,180" stroke="${P.cyan}" stroke-width="10" fill="none" opacity="${0.7 * Math.abs(Math.sin(t * 7 + i))}"/>`).join('');
  s += stamp(t, tQ, 'ВКЛЮЧИТЬ СВЕТ?', '#f2cf6b', 930, 100, -3) + (t > tQ + 0.6 ? stamp(t, tQ + 0.6, 'НА 10 СЕКУНД', '#e9eef5', 1080, 60, 3) : '');
  if (t > tM) { const n = Math.round(lerp(300, 200, ease((t - tM - 0.2) / 1.2))); s += `<text x="540" y="1320" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="120" fill="${n < 300 ? P.red : G}">$${n} 000 000</text>` + stamp(t, tM, '−100 МЛН', P.red, 1470, 80, -8); }
  return s + progress(15, P.red);
}]);
SHAKE.push([wt(7, 'минус') - 0.1, 0.3, 14]);
// 8 · тишина: дыхание замолкает, обе пары глаз ждут
SCENES.push([ls(8) - 0.3, (t, u) => {
  const st = ramp(t, wt(8, 'замолкает') - 0.2, 0.5);
  const s = full(NAVY) + eyes2(330, 900, 2.0, t % 3 < 0.12 ? 0.1 : 1, 26) + eyes2(760, 900, 2.0, 1 - 0.85 * Math.max(0, Math.sin((t - ls(8)) * 1.4)) * st, -26) + breathW(600, 820, 1 - st, t, 1.2);
  return cam(540, 900, 1.0 + 0.12 * ease(u), s, t, 0.3) + progress(15, P.red);
}]);
// 9 · не включаешь: рука у выключателя отдёргивается
SCENES.push([ls(9) - 0.3, (t, u) => {
  const back = ramp(t, wt(9, 'включаешь') - 0.2, 0.3);
  const s = full(NAVY) + `<g transform="translate(540 900) scale(2.2)">${SWITCH(false)}</g>` + `<g transform="translate(${lerp(640, 900, back)} ${lerp(1000, 1250, back)}) rotate(-30)"><rect x="-26" y="0" width="52" height="300" rx="26" fill="${P.skin}"/><rect x="-60" y="200" width="120" height="400" rx="40" fill="#c8643a"/></g>`;
  return s + stamp(t, wt(9, 'включаешь') - 0.1, 'НЕ ВКЛЮЧАЕШЬ', G, 450, 90) + progress(15, P.red);
}]);
// 10 · день 20: качается, «…кто здесь?» — «я»
SCENES.push([ls(10) - 0.3, (t, u) => {
  const t0 = ls(10) - 0.3, tA = wt(10, 'отвечают') - 0.25, rock = Math.sin(t * 3) * 6;
  let s = DARKROOM(t) + heroA(t, 540, 1720, 1.25, { legL: 95, legL2: -150, legR: 85, legR2: -150, armL: [70, -60], armR: [-70, 60], mouth: 'o', look: Math.sin(t * 2) * 5 }, rock) + spot(540, 1330, 520);
  s = cam(540, 1300, 1.4, s, t, 0.4) + bubble(560, 860, '…кто здесь?', wt(10, 'разговариваешь') - 0.1, t);
  if (t > tA) s += eyes2(840, 640, 2.0, ramp(t, tA, 0.3), -16, '#ffb0a8') + bubble(860, 470, 'я', tA + 0.1, t, true).replace('#e9eef5', '#1a0c0e').replace('fill="#141820"', `fill="${P.red}"`);
  return s + progress(20, P.red) + dayCard(t, t0 + 0.05, 'ДЕНЬ 20');
}]);
SHAKE.push([wt(10, 'отвечают') - 0.1, 0.4, 16]);
// 11 · день 29: часы, пот, дыхание всё ближе — глаза за плечом
SCENES.push([ls(11) - 0.3, (t, u) => {
  const t0 = ls(11) - 0.3, near = ramp(t, wt(11, 'дыхание') - 0.4, 1.4);
  let s = full(NAVY) + face(t, { eyes: 'wide', sweat: 1, mouth: 'line', look: -4 * near }, 540, lerp(2250, 2350, near), lerp(3.0, 3.6, near)) + spot(540, 900, lerp(650, 520, near), 0.85);
  s += `<g transform="translate(200 450) scale(1.3)">${ICON.clock}</g>` + breathW(lerp(900, 760, near), lerp(700, 640, near), 0.4 + 0.6 * near, t, 1.4);
  if (near > 0.6) s += eyes2(850, 560, 1.9, ramp(near, 0.6, 0.3), -16);
  return s + progress(29, P.red) + dayCard(t, t0 + 0.05, 'ДЕНЬ 29') + redVig(0.3 + 0.3 * near);
}]);
// 12 · день 30: щелчок — СВЕТ! щуришься — никого — два одеяла
SCENES.push([ls(12) - 0.3, (t, u) => {
  const t0 = ls(12) - 0.3, tK = wt(12, 'щелчок') - 0.1, tL = wt(12, 'свет') - 0.15, tSq = wt(12, 'щуришься') - 0.2, tTwo = wt(12, 'два') - 0.35;
  if (t < tL) return full(NAVY) + `<g transform="translate(540 900) scale(2.4)">${SWITCH(t > tK)}</g>` + progress(30, G) + dayCard(t, t0 + 0.05, 'ДЕНЬ 30');
  if (t < tSq + 1.0) return full('#fff6d8') + face(t, { eyes: 'closed', mouth: 'line', armL: [160, -60] }, 540, 2250, 3.1) + full('#fff', 0.8 * (1 - ramp(t, tL, 0.5))) + stamp(t, tL, 'СВЕТ!', '#e8a33d', 400, 140);
  const k = ramp(t, tTwo, 0.6);
  let s = room(t, { lamp: 1 }) + `<g transform="translate(400 1600) scale(2 1.1)">${ICON.blanket}</g>` + heroA(t, 400, 1700, 1.0, { eyes: 'wide', mouth: 'o', look: 6 });
  s += `<g opacity="${k}"><g transform="translate(760 1640) rotate(6) scale(2 1.1)">${ICON.blanket.replace(/#7a4fa0/g, '#4a5a70').replace(/#5e3a80/g, '#384658')}</g><ellipse cx="760" cy="1610" rx="90" ry="26" fill="#000" opacity=".25"/></g>`;
  return cam(lerp(540, 700, k), lerp(1350, 1550, k), lerp(1.1, 2.0, k), s, t, 0.3) + (k > 0.5 ? stamp(t, tTwo + 0.4, 'ДВА ОДЕЯЛА', P.red, 400, 90) : '') + progress(30, G);
}]);
SHAKE.push([wt(12, 'свет') - 0.1, 0.3, 16], [wt(12, 'два') - 0.1, 0.4, 16]);
// 13 · $300 млн — твои! прыгает, деньги взрываются
SCENES.push([ls(13) - 0.3, (t, u) => {
  const j = Math.abs(Math.sin(t * 7)) * 60;
  return full(CREAM) + moneyRain(t, 1) + moneyRain(t + 3.3, 1) + heroA(t, 540, 1750 - j, 2.2, { mouth: 'smile', armL: [150 + 15 * Math.sin(t * 14), -20], armR: [-150 - 15 * Math.sin(t * 14), 20] }) + MONEY('$300 000 000 ✓') + stamp(t, ls(13) - 0.1, 'ТВОИ!', G, 420, 130, -6);
}]);
// 14 · вопросы зрителю
SCENES.push([ls(14) - 0.3, (t, u) => {
  const k2 = ramp(t, wt(14, 'какие') - 0.2, 0.3);
  const btn = (y, label, col, t0) => { const b = bounceIn(t, t0); return b ? `<g transform="translate(540 ${y}) scale(${b})"><rect x="-330" y="-70" width="660" height="140" rx="34" fill="#0f1424" stroke="${col}" stroke-width="6"/>
    <text x="0" y="18" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="50" fill="${col}">${label}</text></g>` : ''; };
  let s = full('#111318') + stamp(t, ls(14) - 0.3, 'А ТЫ БЫ ВКЛЮЧИЛ?', '#f2cf6b', 440, 80, -3) + btn(680, 'ВКЛЮЧИЛ · $200 млн', P.amber, ls(14) + 0.3) + btn(860, 'ТЕРПЕЛ · $300 млн', G, ls(14) + 0.6);
  if (k2 > 0) s += `<g opacity="${k2}"><text x="540" y="1080" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="60" fill="#e9eef5">А какие 3 предмета взял бы ты?</text>
    ${[0, 1, 2].map(i => `<g transform="translate(${280 + i * 260} 1270) scale(${bounceIn(t, wt(14, 'какие') + i * 0.15)})"><rect x="-110" y="-130" width="220" height="260" rx="24" fill="none" stroke="#5a6070" stroke-width="6" stroke-dasharray="18 12"/><text x="0" y="40" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="100" fill="#5a6070">?</text></g>`).join('')}</g>`;
  return s;
}]);
if (typeof module !== 'undefined') module.exports = { render, T_END };
