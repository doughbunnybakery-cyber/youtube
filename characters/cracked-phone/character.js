// Cracked-phone character. One fixed geometry, drawn in 1080p pixels (outline = 4 px at 1080p), so wide (16:9) and
// vertical (9:16) exports use the identical size and proportions. CHAR(expr) -> SVG string, 260 x 360 px.
window.CHAR = (function () {
  const NAVY = "#1F2B40", IVORY = "#F7EEDC", MINT = "#9FE3C4", O = `stroke="${NAVY}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`;
  // face parts per expression, in head-centred coordinates (head centre 0,0; radius 72)
  const F = {
    confident:      { eyes: [[-24, -4], [24, -4]], brows: [[-36, -26, -12, -30], [12, -32, 36, -24]], mouth: "M-20 24 Q4 38 26 18" },
    frozen_smile:   { eyes: [[-24, -6], [24, -6]], brows: [[-36, -34, -12, -34], [12, -34, 36, -34]], mouth: "M-28 20 L28 20 Q28 34 0 34 Q-28 34 -28 20 Z M-22 27 L22 27", fill: "#FFFFFF" },
    offended:       { eyes: [[-22, -2], [22, -2]], brows: [[-36, -22, -12, -34], [12, -34, 36, -22]], mouth: "M-14 30 Q0 20 14 30" },
    calculating:    { eyes: [[-16, -4], [30, -4]], brows: [[-34, -22, -10, -20], [14, -34, 38, -28]], mouth: "M-6 26 L22 24" },
    quietly_pleased:{ eyes: [[-24, -2], [24, -2]], brows: [[-36, -26, -14, -29], [14, -29, 36, -26]], mouth: "M-12 22 Q0 30 12 22", blush: true },
  };
  // head tilt per expression (degrees) — body and phone never change
  const TILT = { confident: -4, frozen_smile: 0, offended: 6, calculating: -8, quietly_pleased: 3 };
  return function (expr = "confident") {
    const f = F[expr], tilt = TILT[expr];
    const eyes = f.eyes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${NAVY}"/>`).join("");
    const brows = f.brows.map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}" fill="none" ${O} stroke-width="6"/>`).join("");
    const blush = f.blush ? `<ellipse cx="-38" cy="14" rx="11" ry="6" fill="#F4A9A0" opacity=".6"/><ellipse cx="38" cy="14" rx="11" ry="6" fill="#F4A9A0" opacity=".6"/>` : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="360" viewBox="0 0 260 360">
  <!-- torso -->
  <rect x="45" y="160" width="170" height="190" rx="48" fill="${MINT}" ${O}/>
  <!-- phone in hand (always: small navy phone, white diagonal crack) -->
  <!-- arm (mint, navy outline) from the shoulder to the hand -->
  <path d="M82 232 Q104 300 150 300" fill="none" stroke="${NAVY}" stroke-width="30" stroke-linecap="round"/>
  <path d="M82 232 Q104 300 150 300" fill="none" stroke="${MINT}" stroke-width="22" stroke-linecap="round"/>
  <g transform="translate(140 200) rotate(-8)">
    <rect x="0" y="0" width="50" height="86" rx="10" fill="${NAVY}" ${O}/>
    <path d="M8 14 L24 38 L19 44 L42 74" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <!-- hand gripping the bottom-left of the phone -->
  <circle cx="152" cy="290" r="15" fill="${IVORY}" ${O}/>
  <!-- head -->
  <g transform="translate(130 92) rotate(${tilt})">
    <circle cx="0" cy="0" r="72" fill="${IVORY}" ${O}/>
    ${blush}${eyes}${brows}
    <path d="${f.mouth}" fill="${f.fill || "none"}" ${O}/>
  </g>
</svg>`;
  };
})();
