// Generic illustrations for the McDonald's explainer. No logos and no Golden Arches shape: the restaurant is a
// plain building whose sign carries the name as ordinary text.
window.ART = {
  building(w = 640, o = {}) {
    const sign = o.sign ?? "McDONALD'S", h = Math.round(w * .66);
    return `<svg width="${w}" height="${h}" viewBox="0 0 500 330">
      <rect x="0" y="300" width="500" height="30" rx="6" fill="#3A4C6B"/>
      <rect x="40" y="110" width="420" height="192" rx="6" fill="#E9DCC2"/>
      <rect x="28" y="92" width="444" height="34" rx="6" fill="${o.roof || "#B7790B"}"/>
      ${sign ? `<rect x="130" y="30" width="240" height="56" rx="10" fill="#23262D"/><rect x="246" y="86" width="8" height="8" fill="#23262D"/>
      <text x="250" y="68" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="${sign.length > 11 ? 22 : 28}" fill="#F7E8C6">${sign}</text>` : ""}
      <rect x="70" y="150" width="130" height="80" rx="6" fill="#9CC3E6" opacity=".85"/><rect x="215" y="150" width="70" height="80" rx="6" fill="#9CC3E6" opacity=".85"/>
      <rect x="215" y="200" width="70" height="102" rx="4" fill="#7A5A3A"/><circle cx="273" cy="252" r="5" fill="#F7E8C6"/>
      <rect x="330" y="160" width="110" height="80" rx="8" fill="#9CC3E6" opacity=".85" stroke="#23262D" stroke-width="5"/>
      <text x="385" y="268" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="18" fill="#23262D">DRIVE-THRU</text>
    </svg>`;
  },
  car(w = 300, c = "#E0473F") {
    return `<svg width="${w}" height="${w * .5}" viewBox="0 0 220 110"><path d="M14 72 Q14 50 36 48 L62 22 Q70 14 84 14 L150 14 Q162 14 170 24 L192 48 Q210 50 210 70 L210 82 L14 82 Z" fill="${c}"/>
      <path d="M72 26 L92 26 L92 48 L52 48 Z M102 26 L148 26 L168 48 L102 48 Z" fill="#CFE3F5"/>
      <circle cx="58" cy="84" r="20" fill="#141C2B"/><circle cx="58" cy="84" r="8" fill="#7B7F88"/><circle cx="170" cy="84" r="20" fill="#141C2B"/><circle cx="170" cy="84" r="8" fill="#7B7F88"/></svg>`;
  },
  burger(w = 180) {
    return `<svg width="${w}" height="${w * .78}" viewBox="0 0 160 125"><path d="M12 58 Q12 8 80 8 Q148 8 148 58 Z" fill="#E7A94B"/>
      ${[40, 62, 84, 106, 120].map((x, i) => `<ellipse cx="${x}" cy="${26 + (i % 2) * 10}" rx="4" ry="2.4" fill="#FFF4DF"/>`).join("")}
      <path d="M8 62 L20 72 L32 62 L44 72 L56 62 L68 72 L80 62 L92 72 L104 62 L116 72 L128 62 L140 72 L152 62 L152 66 L8 66 Z" fill="#5CB85C"/>
      <rect x="10" y="68" width="140" height="22" rx="10" fill="#6B3E26"/><rect x="14" y="66" width="132" height="8" rx="3" fill="#F2C14E"/>
      <path d="M14 94 L146 94 Q146 118 120 118 L40 118 Q14 118 14 94 Z" fill="#E09A3E"/></svg>`;
  },
  person(w = 150, c = "#45C486", o = {}) {
    return `<svg width="${w}" height="${w * 1.5}" viewBox="0 0 120 180"><circle cx="60" cy="40" r="30" fill="#F7E8C6"/>
      <path d="M12 176 Q12 86 60 84 Q108 86 108 176 Z" fill="${c}"/>${o.apron ? `<path d="M40 112 L80 112 L84 176 L36 176 Z" fill="#FFFDF7" opacity=".9"/>` : ""}
      ${o.hat ? `<rect x="30" y="8" width="60" height="16" rx="6" fill="${o.hat}"/>` : ""}</svg>`;
  },
  land(w = 520) {
    return `<svg width="${w}" height="${w * .3}" viewBox="0 0 520 156"><path d="M0 70 L520 70 L520 156 L0 156 Z" fill="#6B5A3E"/><path d="M0 60 L520 60 L520 78 L0 78 Z" fill="#5CA35A"/>
      ${[30, 110, 190, 270, 350, 430, 500].map((x) => `<path d="M${x} 100 l14 0" stroke="#8A7552" stroke-width="5" stroke-linecap="round"/>`).join("")}</svg>`;
  },
  doc(title, lines, o = {}) {
    return `<div class="rcpt" style="width:${o.w || 420}px;padding:28px 34px"><div class="hd" style="text-align:center">${title}</div>
      <div style="border-top:3px dashed #D9D0BE;margin:16px 0 8px"></div>${lines.map((l) => `<div class="mono" style="font-size:${o.fs || 32}px;padding:7px 0;white-space:normal">${l}</div>`).join("")}</div>`;
  },
};
