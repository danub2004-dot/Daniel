// «Видео в галерее» — отдельный шортс. render(t) из common/lib.js
T_END = le(8) + 2.8;
KEY = [
  [/^(видео|камера|галерее|зеркал|кадре|телефоном|длину)/i, P.cyan],
  [/^(три|двенадцать|ночи|комната|шкаф|углу|угла|угол)/i, P.amber],
  [/^(ты|я)$/i, P.red],
  [/^(снимал|снимает|шепчет|тише|разбуди|улыбаешься|идёт|сейчас|посмотришь)/i, P.red]
];
const NVDEF = `<defs><filter id="nv"><feColorMatrix type="matrix" values="0.35 0.6 0.1 0 0.02  0.4 0.75 0.15 0 0.06  0.25 0.5 0.1 0 0.02  0 0 0 1 0"/></filter></defs>`;
const pad = n => String(n).padStart(2, '0');
const stamp = (h, m, sec) => `${pad(h)}:${pad(m)}:${pad(Math.floor(sec) % 60)}`;
// спящий в кровати (повёрнут), можно «перевернуть»
const sleeper = (turn = 0) => at(1010, 1340, 0.72, mark2({ eyes: 'closed', buds: false, armL: [0, 0], armR: [0, 0], head: 8 * turn }), -90 + 6 * turn) +
  `<path d="M700,1275 Q${870 + 30 * turn},${1255 - 25 * turn} 1050,1275 L1050,1392 L700,1392Z" fill="#2a3a55"/>`;
// зеркало на стене справа: в нём — «ты», стоишь с телефоном и улыбаешься
function mirror(t, o = {}) {
  const q = Object.assign({ fig: 0, grin: false }, o);
  let s = `<rect x="770" y="360" width="250" height="680" rx="12" fill="#2a2f3a"/><clipPath id="mirC"><rect x="786" y="376" width="218" height="648" rx="8"/></clipPath>
    <g clip-path="url(#mirC)"><rect x="786" y="376" width="218" height="648" fill="#121a2a"/><rect x="786" y="860" width="218" height="200" fill="#1c2236"/>`;
  if (q.fig) s += `<g opacity="${q.fig}">${at(900, 1120, 0.95, mark2({ phone: true, glow: 1, armR: [-12, 158], grin: q.grin, double: true, look: -2 }))}</g>`;
  s += `<polygon points="800,376 850,376 800,700" fill="#fff" opacity=".07"/></g>`;
  return s;
}
const room = (t, o = {}) => bgBedroom({ clock: o.clock || '03:12', curtain: Math.sin(t * 1.1) * 0.3 }) + mirror(t, o) + (o.sleep !== false ? sleeper(o.turn || 0) : '');
// «съёмка из угла»: зелёный ночной режим + REC + время
function nightcam(t, inner, ts, o = {}) {
  const rec = Math.floor(t * 2) % 2;
  let s = NVDEF + `<g filter="url(#nv)">${inner}</g><rect width="1080" height="1920" fill="#2bff8a" opacity=".05"/>`;
  for (let y = 0; y < 1920; y += 6) s += `<rect y="${y}" width="1080" height="2" fill="#000" opacity=".12"/>`;
  s += `<rect width="1080" height="1920" fill="url(#gVig)"/>`;
  s += `<circle cx="96" cy="140" r="16" fill="${P.red}" opacity="${rec}"/><text x="126" y="154" font-family="JetBrains Mono" font-weight="800" font-size="40" fill="#e6ecf3">REC</text>
    <text x="1000" y="154" text-anchor="end" font-family="JetBrains Mono" font-weight="800" font-size="40" fill="#e6ecf3">${ts}</text>
    <path d="M60,240 v-60 h60 M1020,240 v-60 h-60 M60,1500 v60 h60 M1020,1500 v60 h-60" stroke="#e6ecf3" stroke-width="5" fill="none" opacity=".7"/>`;
  return s;
}
// галерея на экране телефона
function gallery(t, hl = 1) {
  let s = `<rect x="-14" y="-14" width="448" height="888" rx="56" fill="#05070c"/><rect width="420" height="860" rx="44" fill="#0b1018"/>
    <text x="34" y="36" font-family="JetBrains Mono" font-weight="700" font-size="20" fill="#c7d0dc">08:14</text>
    <text x="30" y="110" font-family="Inter Display" font-weight="900" font-size="40" fill="#e6ecf3">Галерея</text>
    <text x="30" y="160" font-family="Inter Display" font-weight="700" font-size="22" fill="#9aa7b8">Сегодня</text>`;
  const cols = ['#3a3040', '#2a3a48', '#40352a', '#2a402f', '#3a2a2a', '#2f2f40', '#36404a', '#3f3426'];
  for (let i = 0; i < 9; i++) {
    const x = 18 + (i % 3) * 132, y = 180 + Math.floor(i / 3) * 132;
    if (i === 0) {
      s += `<rect x="${x}" y="${y}" width="126" height="126" fill="#0c1a12"/><rect x="${x + 20}" y="${y + 70}" width="86" height="34" rx="6" fill="#2a4a36"/><circle cx="${x + 40}" cy="${y + 80}" r="10" fill="#3a6a4a"/>
        <rect x="${x}" y="${y}" width="126" height="126" fill="none" stroke="${P.red}" stroke-width="${5 * hl}" opacity="${hl}"/>
        <text x="${x + 8}" y="${y + 120}" font-family="JetBrains Mono" font-weight="800" font-size="18" fill="#fff">▶ 03:12</text>`;
    } else s += `<rect x="${x}" y="${y}" width="126" height="126" fill="${cols[i % 8]}"/><circle cx="${x + 90}" cy="${y + 40}" r="16" fill="#fff" opacity=".08"/>`;
  }
  return s;
}
// плеер: длина видео растёт, LIVE
function player(t, secs) {
  const h = Math.floor(secs / 3600), m = Math.floor(secs / 60) % 60;
  return `<rect x="-14" y="-14" width="448" height="888" rx="56" fill="#05070c"/><rect width="420" height="860" rx="44" fill="#0b1018"/>
    <rect y="140" width="420" height="420" fill="#0c1a12"/><rect x="120" y="380" width="200" height="70" rx="10" fill="#2a4a36"/><circle cx="160" cy="400" r="20" fill="#3a6a4a"/>
    <rect x="30" y="610" width="360" height="8" rx="4" fill="#2a3040"/><rect x="30" y="610" width="${300 + 60 * ((t * 0.3) % 1)}" height="8" rx="4" fill="${P.red}"/>
    <text x="30" y="680" font-family="JetBrains Mono" font-weight="800" font-size="34" fill="#e6ecf3">${h}:${pad(m)}:${pad(Math.floor(secs) % 60)}</text>
    <circle cx="300" cy="668" r="9" fill="${P.red}" opacity="${Math.floor(t * 3) % 2}"/><text x="318" y="680" font-family="Inter Display" font-weight="900" font-size="30" fill="${P.red}">LIVE</text>`;
}
const phone = (t, inner, sh = 0.5) => full('#05070d') + `<circle cx="540" cy="900" r="700" fill="url(#gCyan)" opacity=".1"/>` + at(214 + (noise(t, 3) - 0.5) * 10 * sh, 170, 1.55, inner);
const opening = (t, u) => cam(540, 960, 1.02 + 0.06 * u, phone(t, gallery(t, 0.5 + 0.5 * Math.sin(t * 6))), t, 0.5);

SCENES = [];
// 0 · новое видео в галерее, 03:12
SCENES.push([0, (t, u) => {
  let s = opening(t, u);
  const k = ramp(t, wt(0, 'снято') - 0.2, 0.3);
  if (k > 0) s += `<g opacity="${k}"><rect x="300" y="1240" width="480" height="110" rx="24" fill="#05070d" opacity=".85"/><text x="540" y="1318" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="70" fill="${P.red}">03:12</text></g>`;
  return s + redVig(0.5 * pulse(t, wt(0, 'снимал') - 0.1, 1));
}]);
// 1 · включаешь: твоя комната, ты спишь
SCENES.push([ls(1) - 0.3, (t, u) => nightcam(t, cam(850, 1300, lerp(1.7, 2.1, ease(u)), room(t), t, 0.3), stamp(3, 12, 4 + t))]);
// 2 · камера в углу — там, где сейчас шкаф
SCENES.push([ls(2) - 0.3, (t, u) => {
  const tNow = wt(2, 'ровно') - 0.2;
  if (t < tNow) return nightcam(t, cam(lerp(800, 600, ease(u * 2)), 1150, lerp(1.6, 1.0, ease(u * 2)), room(t), t, 0.3), stamp(3, 12, 9 + t));
  const s = bgBedroom({ clock: '08:14' }) + mirror(t) + `<rect width="1080" height="1920" fill="#b9d6ff" opacity=".08"/>
    <rect x="-60" y="260" width="420" height="1300" fill="#3a2a20"/><rect x="-60" y="260" width="420" height="40" fill="#4a3628"/><rect x="146" y="320" width="8" height="1200" fill="#2a1d14"/>
    <circle cx="120" cy="900" r="10" fill="#c9b27a"/><circle cx="180" cy="900" r="10" fill="#c9b27a"/>`;
  return cam(260, 900, 1.35 + 0.1 * u, s, t, 0.5) + redVig(0.4 * pulse(t, wt(2, 'шкаф') - 0.1, 1));
}]);
// 3 · переворачиваешься; «Тише. Не разбуди»
SCENES.push([ls(3) - 0.3, (t, u) => {
  const turn = ramp(t, wt(3, 'переворачиваешься'), 1.2), tW = wt(3, 'тише') - 0.2;
  let s = nightcam(t, cam(820, 1300, 1.8, room(t, { turn }), t, 0.25), stamp(3, 14, 31 + t));
  if (t > tW) s += `<g opacity="${ramp(t, tW, 0.3)}"><rect x="220" y="1060" width="640" height="120" rx="60" fill="#05070d" opacity=".75"/>
    <text x="540" y="1138" text-anchor="middle" font-family="Inter Display" font-weight="800" font-style="italic" font-size="52" fill="#e6ecf3">«Тише. Не разбуди»</text></g>`;
  return s;
}]);
// 4 · камера поворачивается к зеркалу
SCENES.push([ls(4) - 0.3, (t, u) => nightcam(t, cam(lerp(820, 895, ease(u)), lerp(1300, 760, ease(u)), lerp(1.8, 2.3, ease(u)), room(t, { turn: 1 }), t, 0.4), stamp(3, 15, 2 + t))]);
// 5 · в зеркале — ты, стоишь и улыбаешься
SCENES.push([ls(5) - 0.3, (t, u) => {
  const fig = ramp(t, wt(5, 'тот') - 0.3, 0.6), grin = t > wt(5, 'улыбаешься') - 0.1;
  return nightcam(t, cam(895, lerp(760, 690, u), lerp(2.3, 2.8, ease(u)), room(t, { turn: 1, fig, grin }), t, 0.3), stamp(3, 15, 6 + t)) + redVig(0.5 * ramp(t, wt(5, 'улыбаешься') - 0.1, 0.5));
}]);
// 6 · длина видео — оно всё ещё идёт
SCENES.push([ls(6) - 0.3, (t, u) => cam(540, 900, 1.05 + 0.1 * u, phone(t, player(t, 4 * 3600 + 59 * 60 + 40 + t * 3)), t, 0.4) + redVig(0.5 * pulse(t, wt(6, 'идёт'), 1))]);
// 7 · в кадре — ты, прямо сейчас, с телефоном; смотришь в угол
SCENES.push([ls(7) - 0.3, (t, u) => {
  const tUp = wt(7, 'угла') - 0.3, up = t > tUp;
  const inner = bgBedroom({ clock: '08:14' }) + mirror(t) + `<rect x="700" y="1275" width="350" height="117" rx="20" fill="#2a3a55"/>` +
    at(640, 1500, 1.0, mark2({ phone: true, glow: 1, armR: [-12, 158], look: up ? -4 : 3, head: up ? -6 : 8, eyes: up ? 'wide' : 'open' }));
  return nightcam(t, cam(lerp(620, 620, u), lerp(1150, 1080, u), lerp(1.4, 2.2, ramp(t, tUp, 1.0)), inner, t, 0.3), stamp(8, 14, 20 + t)) + redVig(0.6 * ramp(t, tUp, 0.5));
}]);
// 8 · «Ты посмотришь в угол?» → петля к началу
SCENES.push([ls(8) - 0.3, (t, u) => {
  if (t > T_END - 0.35) return opening(t - (T_END - 0.35), 0);
  const k = ramp(t, ls(8) - 0.3, 0.3);
  const btn = (y, label, col) => `<g transform="translate(540 ${y})"><rect x="-260" y="-90" width="520" height="180" rx="40" fill="#0f1424" stroke="${col}" stroke-width="6"/>
    <text x="0" y="22" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="60" fill="${col}">${label}</text></g>`;
  return `<g opacity="${k}">${full('#06080f')}<text x="540" y="760" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="100" fill="#e9eef5">Ты посмотришь</text>
    <text x="540" y="880" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="100" fill="${P.red}">в угол?</text>
    ${btn(1100, 'ПОСМОТРЮ', P.cyan)}${btn(1330, 'НИ ЗА ЧТО', P.red)}
    <text x="540" y="1530" text-anchor="middle" font-family="Inter Display" font-weight="800" font-size="44" fill="#9fb0c6" opacity="${ramp(t, le(8) + 0.2, 0.4)}">пиши в комментариях 👇</text></g>`;
}]);
if (typeof module !== 'undefined') module.exports = { render, T_END };
