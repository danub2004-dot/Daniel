// Общая библиотека челлендж-шортсов: герой, комната, иконки, плашки + динамика (рывки камеры, плашки дней, штампы).
// Подключать после common/lib.js; ролик задаёт T_END, KEY, CARD_KEYS, SCENES, SHAKE.push(...)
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
let PUNCH = null;
const SHAKE = [];   // [t0, длительность, амплитуда]
function render(t) {
  let si = 0; while (si < SCENES.length - 1 && t >= SCENES[si + 1][0]) si++;
  const a = SCENES[si][0], b = si < SCENES.length - 1 ? SCENES[si + 1][0] : T_END, u = clamp((t - a) / (b - a));
  const s = SCENES[si][1](t, u);
  if (!PUNCH) PUNCH = WL.filter(w => keyColor(w.w)).map(w => w.s);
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

