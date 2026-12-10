// تصویر بازی‌ها به‌صورت SVG داخل خود برنامه — بدون هیچ فایل یا درخواست اینترنتی
// uid برای این است که شناسهٔ گرادیان وقتی یک بازی دوبار در صفحه می‌آید تکراری نشود
const wrap = (u, c1, c2, body) =>
  `<svg viewBox="0 0 200 112" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">` +
  `<defs><linearGradient id="g${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>` +
  `<rect width="200" height="112" fill="url(#g${u})"/>${body}</svg>`;

const ART = {
  reaction: u => wrap(u, '#2a1470', '#ff4d8d',
    `<circle cx="40" cy="30" r="26" fill="#fff" opacity=".08"/><circle cx="165" cy="85" r="34" fill="#fff" opacity=".08"/>` +
    `<polygon points="112,10 74,64 100,64 88,102 130,46 104,46" fill="#ffd166"/>`),

  memory: u => wrap(u, '#1b1446', '#4a2260',
    `<rect x="52" y="16" width="44" height="38" rx="11" fill="#7c5cff"/>` +
    `<rect x="104" y="16" width="44" height="38" rx="11" fill="#ff4d8d" stroke="#fff" stroke-width="3"/>` +
    `<rect x="52" y="60" width="44" height="38" rx="11" fill="#3fe0c8"/>` +
    `<rect x="104" y="60" width="44" height="38" rx="11" fill="#ffd166"/>`),

  math: u => wrap(u, '#1b3a7a', '#7c5cff',
    `<rect x="14" y="86" width="52" height="10" rx="5" fill="#3fe0c8"/>` +
    `<rect x="78" y="64" width="46" height="10" rx="5" fill="#3fe0c8"/>` +
    `<rect x="134" y="42" width="52" height="10" rx="5" fill="#3fe0c8"/>` +
    `<path d="M40 80 Q60 36 101 58" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="4 5" opacity=".7"/>` +
    `<circle cx="104" cy="54" r="9" fill="#ffd166"/><circle cx="107" cy="52" r="2" fill="#1b1446"/>`),

  snake: u => wrap(u, '#0f2a3a', '#1b1446',
    `<circle cx="40" cy="34" r="8" fill="#ff4d8d"/><rect x="39" y="22" width="3" height="6" rx="1.5" fill="#3fe0a0"/>` +
    `<path d="M26 86 C56 30 88 104 120 58 S168 56 176 34" fill="none" stroke="#3fe0a0" stroke-width="15" stroke-linecap="round"/>` +
    `<circle cx="176" cy="34" r="11" fill="#3fe0a0"/><circle cx="179" cy="31" r="2.6" fill="#0f2a3a"/>`),

  astra: u => wrap(u, '#0d0a24', '#3a1a7a',
    `<circle cx="22" cy="20" r="1.8" fill="#fff"/><circle cx="170" cy="16" r="2.2" fill="#fff"/><circle cx="150" cy="70" r="1.5" fill="#fff"/><circle cx="44" cy="84" r="2" fill="#fff"/><circle cx="180" cy="96" r="1.6" fill="#fff"/><circle cx="68" cy="40" r="1.4" fill="#fff"/>` +
    `<path d="M100 12 C113 28 115 58 113 78 L87 78 C85 58 87 28 100 12Z" fill="#f4f1ff"/>` +
    `<circle cx="100" cy="46" r="7" fill="#7c5cff"/>` +
    `<path d="M87 68 L72 92 L90 84Z M113 68 L128 92 L110 84Z" fill="#ff4d8d"/>` +
    `<path d="M93 80 L100 104 L107 80Z" fill="#ffd166"/>`),

  gunball: u => wrap(u, '#3a1260', '#1b1446',
    `<circle cx="56" cy="68" r="22" fill="#ff4d8d"/><circle cx="48" cy="60" r="6" fill="#fff" opacity=".35"/>` +
    `<circle cx="142" cy="50" r="15" fill="#7c5cff"/>` +
    `<circle cx="142" cy="50" r="28" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/>` +
    `<path d="M142 14 V30 M142 70 V86 M106 50 H122 M162 50 H178" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>`),

  lightpuzzle: u => wrap(u, '#1b1446', '#2a1470',
    `<circle cx="100" cy="56" r="18" fill="#ffd166" opacity=".25"/><circle cx="70" cy="28" r="18" fill="#ffd166" opacity=".25"/><circle cx="130" cy="84" r="18" fill="#ffd166" opacity=".25"/>` +
    `<g fill="#fff" opacity=".15"><circle cx="100" cy="28" r="9"/><circle cx="130" cy="28" r="9"/><circle cx="70" cy="56" r="9"/><circle cx="130" cy="56" r="9"/><circle cx="70" cy="84" r="9"/><circle cx="100" cy="84" r="9"/></g>` +
    `<g fill="#ffd166"><circle cx="100" cy="56" r="9"/><circle cx="70" cy="28" r="9"/><circle cx="130" cy="84" r="9"/></g>`)
};

export function gameArt(id, uid) {
  const f = ART[id];
  return f ? f(uid || id) : '';
}
