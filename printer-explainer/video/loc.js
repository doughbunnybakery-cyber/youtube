// Locations experiment (?loc=1, Shorts tests only): original vector sets drawn behind a scene's content so the
// action reads as taking place somewhere real. Muted palette tones, kept darker than the content, with a soft scrim
// behind the content zone so prices, labels and captions keep their contrast. 1080 x 1920 (vertical) each.
window.LOCS = (function () {
  const NAVY = "#101C30", IV = "#FFF4DF", MINT = "#67E8BB", AMB = "#FFBC6B", LAV = "#C6B9FF";
  const W = 1080, H = 1920;
  let uid = 0;
  const glow = (id) => `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>`;
  // dark scrim behind the content zone (y0..y1), so foreground text never sits on busy detail
  const scrim = (id, y0, y1, a = .62) => `<radialGradient id="${id}" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="${NAVY}" stop-opacity="${a}"/><stop offset=".65" stop-color="${NAVY}" stop-opacity="${a * .55}"/><stop offset="1" stop-color="${NAVY}" stop-opacity="0"/></radialGradient>`
    + `<rect x="-120" y="${y0}" width="${W + 240}" height="${y1 - y0}" fill="url(#${id})"/>`;
  const svg = (body, defs = "") => `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block">${defs ? `<defs>${defs}</defs>` : ""}${body}</svg>`;
  const wrapDiv = (s) => `<div style="width:${W}px;height:${H}px;pointer-events:none">${s}</div>`;

  // ---- 1. electronics store: the printer aisle --------------------------------------------------------------
  function store(o = {}) {
    const g = "lg" + uid++, sc = "ls" + uid++, fl = "lf" + uid++;
    const shelfY = o.shelfY || 623;          // the display shelf the printer stands on
    // printer boxes on a high shelf: off-white boxes with a printer pictogram (no brand)
    const box = (x, y, w, h) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="6" fill="#33496E" stroke="#3E5680" stroke-width="3"/>
      <rect x="${w * .2}" y="${h * .32}" width="${w * .6}" height="${h * .36}" rx="5" fill="none" stroke="${IV}" stroke-opacity=".28" stroke-width="4"/>
      <rect x="${w * .3}" y="${h * .2}" width="${w * .4}" height="${h * .14}" fill="none" stroke="${IV}" stroke-opacity=".22" stroke-width="3"/>
      <rect x="${w * .08}" y="${h * .08}" width="${w * .25}" height="8" rx="3" fill="${MINT}" fill-opacity=".35"/></g>`;
    let boxes = "";
    for (let i = 0; i < 6; i++) boxes += box(40 + i * 170, 318, 150, 118 - (i % 2) * 14 + (i % 2) * 14);
    // pegboard with hanging ink blister packs (behind the cartridges that fly in)
    let peg = "";
    for (let y = 680; y < 1100; y += 34) for (let x = 40; x < 1040; x += 34) peg += `<circle cx="${x}" cy="${y}" r="3" fill="#0F1A2E" fill-opacity=".8"/>`;
    const packs = [[60, 1010, MINT], [190, 1010, LAV], [320, 1010, AMB], [760, 760, MINT], [880, 760, LAV], [1000, 760, AMB], [820, 940, AMB], [950, 940, MINT]]
      .map(([x, y, c]) => `<g transform="translate(${x} ${y})" opacity=".55"><path d="M-2 -40 L-2 -18" stroke="#6F7F99" stroke-width="5"/>
        <rect x="-44" y="-20" width="88" height="112" rx="8" fill="#2E4266" stroke="#4A6290" stroke-width="3"/>
        <rect x="-26" y="0" width="52" height="64" rx="7" fill="${c}" fill-opacity=".55"/><rect x="-16" y="12" width="32" height="14" rx="3" fill="${NAVY}" fill-opacity=".6"/></g>`).join("");
    // shelf boards with an amber price strip and blank shelf tags
    const board = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="20" fill="#3A5078"/><rect x="${x}" y="${y + 20}" width="${w}" height="16" fill="#26385A"/>
      <rect x="${x}" y="${y + 20}" width="${w}" height="5" fill="${AMB}" fill-opacity=".35"/>
      ${Array.from({ length: Math.floor(w / 150) }, (_, k) => `<rect x="${x + 30 + k * 150}" y="${y + 24}" width="44" height="14" rx="2" fill="${IV}" fill-opacity=".22"/>`).join("")}`;
    // floor tiles in perspective, vanishing point above the content
    const vx = 540, vy = 820; let tiles = "";
    for (let k = -9; k <= 9; k++) tiles += `<path d="M${vx + k * 30} ${1180} L${vx + k * 260} ${H}" stroke="#2C3F63" stroke-width="3"/>`;
    for (let y = 1180, d = 26; y < H; y += d, d *= 1.32) tiles += `<path d="M-40 ${y} L${W + 40} ${y}" stroke="#2C3F63" stroke-width="3"/>`;
    const body = `
      <rect width="${W}" height="${H}" fill="#1A2A47"/>
      <rect width="${W}" height="270" fill="#111D33"/>
      ${[[120, 880], [210, 960]].map(([y, w]) => `<ellipse cx="540" cy="${y}" rx="${w / 2}" ry="40" fill="${IV}" fill-opacity=".10" filter="url(#${g})"/><rect x="${540 - w / 2}" y="${y - 7}" width="${w}" height="14" rx="7" fill="${IV}" fill-opacity=".55"/>`).join("")}
      <!-- shelving unit: uprights, back panel, boards -->
      <rect x="20" y="300" width="${W - 40}" height="870" fill="#1E3052"/>
      ${board(20, 436, W - 40)}${boxes}
      <rect x="20" y="660" width="${W - 40}" height="460" fill="#203357"/>${peg}${packs}
      ${board(20, shelfY, 470)}${board(20, 1120, W - 40)}
      <rect x="12" y="300" width="18" height="880" fill="#30466C"/><rect x="${W - 30}" y="300" width="18" height="880" fill="#30466C"/>
      <!-- floor -->
      <rect y="1170" width="${W}" height="${H - 1170}" fill="url(#${fl})"/>${tiles}
      <ellipse cx="540" cy="1420" rx="420" ry="60" fill="${IV}" fill-opacity=".05" filter="url(#${g})"/>
      <!-- hanging aisle sign -->
      <path d="M520 236 L520 330 M860 236 L860 330" stroke="#4A5C7E" stroke-width="4"/>
      <rect x="490" y="330" width="400" height="56" rx="10" fill="#182742" stroke="#3E5680" stroke-width="3"/><rect x="490" y="330" width="12" height="56" rx="4" fill="${MINT}" fill-opacity=".7"/>
      <text x="696" y="366" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" letter-spacing="2.5" fill="${IV}" fill-opacity=".75">AISLE 7 · PRINTERS &amp; INK</text>
      ${scrim(sc, 380, 1160, .55)}`;
    const defs = glow(g) + `<linearGradient id="${fl}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22355A"/><stop offset="1" stop-color="#16233D"/></linearGradient>`;
    return wrapDiv(svg(body, defs));
  }

  // ---- 2. company meeting room: glass whiteboard + night window ---------------------------------------------
  function office() {
    const g = "og" + uid++, sc = "os" + uid++, sk = "ok" + uid++;
    // night skyline through the window (x 650..1050, y 300..1010)
    let city = "";
    const blds = [[660, 640, 90], [745, 560, 70], [810, 700, 110], [915, 520, 80], [985, 610, 70]];
    for (const [x, y, w] of blds) {
      city += `<rect x="${x}" y="${y}" width="${w}" height="${1010 - y}" fill="#14213A"/>`;
      for (let wy = y + 20; wy < 990; wy += 34) for (let wx = x + 12; wx < x + w - 14; wx += 22)
        if (((wx * 7 + wy * 3) % 5) < 2) city += `<rect x="${wx}" y="${wy}" width="10" height="14" fill="${AMB}" fill-opacity=".32"/>`;
    }
    const body = `
      <rect width="${W}" height="${H}" fill="#1B2C4B"/>
      <rect width="${W}" height="240" fill="#121E34"/>
      <!-- pendant light -->
      <path d="M300 0 L300 170" stroke="#3B4D70" stroke-width="4"/><path d="M230 210 L370 210 L330 168 L270 168 Z" fill="#2B3E62"/>
      <ellipse cx="300" cy="230" rx="160" ry="40" fill="${IV}" fill-opacity=".12" filter="url(#${g})"/>
      <!-- window with the city at night -->
      <rect x="640" y="290" width="420" height="730" rx="8" fill="url(#${sk})"/>
      <circle cx="960" cy="380" r="34" fill="${IV}" fill-opacity=".22"/>
      ${city}
      <path d="M640 290 h420 v730 h-420 Z M850 290 V1020 M640 655 H1060" fill="none" stroke="#3C5073" stroke-width="14"/>
      <!-- glass whiteboard on an aluminium frame, marker tray -->
      <rect x="24" y="400" width="600" height="640" rx="10" fill="#172640" stroke="#7A879E" stroke-opacity=".55" stroke-width="8"/>
      <path d="M60 430 L200 430" stroke="${IV}" stroke-opacity=".07" stroke-width="22" stroke-linecap="round"/>
      <rect x="40" y="1040" width="568" height="18" rx="5" fill="#5D6B85"/>
      ${[[90, MINT], [130, AMB], [170, LAV]].map(([x, c]) => `<rect x="${x}" y="1028" width="34" height="12" rx="5" fill="${c}" fill-opacity=".7"/>`).join("")}
      <!-- wall clock -->
      <circle cx="140" cy="300" r="46" fill="#22355A" stroke="#4A5E84" stroke-width="6"/><path d="M140 300 L140 270 M140 300 L162 310" stroke="${IV}" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>
      <!-- meeting table edge, mug and papers, chair backs -->
      <rect y="1180" width="${W}" height="${H - 1180}" fill="#15223A"/>
      <path d="M-20 1215 L1100 1215 L1100 1265 L-20 1265 Z" fill="#2A2F45"/><rect x="-20" y="1205" width="${W + 40}" height="14" fill="#3A4060"/>
      <rect x="160" y="1168" width="150" height="40" rx="3" fill="${IV}" fill-opacity=".18" transform="rotate(-4 235 1188)"/>
      <path d="M820 1140 h56 v60 h-56 Z" fill="#E9E1D2" fill-opacity=".45"/><path d="M876 1156 q22 4 0 30" fill="none" stroke="#E9E1D2" stroke-opacity=".45" stroke-width="7"/>
      ${[160, 540, 920].map((x) => `<rect x="${x - 110}" y="1300" width="220" height="250" rx="40" fill="#1E2B47"/>`).join("")}
      ${scrim(sc, 360, 1160, .5)}`;
    const defs = glow(g) + `<linearGradient id="${sk}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0C1426"/><stop offset="1" stop-color="#22304F"/></linearGradient>`;
    return wrapDiv(svg(body, defs));
  }

  // ---- 3. the customer's home office: desk, chair, window, calendar -----------------------------------------
  function home(o = {}) {
    const g = "hg" + uid++, sc = "hs" + uid++, wd = "hw" + uid++;
    const deskY = o.deskY || 908, chairX = o.chairX || 262;
    let stripes = ""; for (let x = 0; x < W; x += 60) stripes += `<rect x="${x}" y="0" width="30" height="${deskY + 260}" fill="#20325A" fill-opacity=".35"/>`;
    let planks = ""; for (let y = 1170; y < H; y += 70) planks += `<path d="M0 ${y} H${W}" stroke="#2E2C40" stroke-width="3"/>` + `<path d="M${(y * 37) % 400 + 100} ${y} v70 M${(y * 53) % 400 + 560} ${y} v70" stroke="#2E2C40" stroke-width="3"/>`;
    // wall calendar: a month grid with a few days crossed off ("a few weeks later")
    let cal = `<rect x="860" y="700" width="170" height="190" rx="8" fill="#E9E1D2" fill-opacity=".30"/><rect x="860" y="700" width="170" height="40" rx="8" fill="${AMB}" fill-opacity=".45"/>`;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
      const x = 876 + c * 30, y = 756 + r * 32;
      cal += `<rect x="${x}" y="${y}" width="22" height="22" rx="3" fill="${NAVY}" fill-opacity=".25"/>`;
      if (r * 5 + c < 16) cal += `<path d="M${x + 3} ${y + 3} L${x + 19} ${y + 19} M${x + 19} ${y + 3} L${x + 3} ${y + 19}" stroke="#E0473F" stroke-opacity=".6" stroke-width="3"/>`;
    }
    const books = [[96, 46, LAV], [126, 54, MINT], [160, 40, AMB], [186, 50, "#7F93B8"], [214, 44, LAV], [300, 50, MINT], [330, 44, "#7F93B8"]]
      .map(([x, h, c]) => `<rect x="${x}" y="${330 - h}" width="24" height="${h}" rx="3" fill="${c}" fill-opacity=".45"/>`).join("");
    const body = `
      <rect width="${W}" height="${H}" fill="#1C2D4C"/>${stripes}
      <!-- window with curtains, moon -->
      <rect x="650" y="250" width="380" height="380" rx="6" fill="url(#${wd})"/><circle cx="950" cy="330" r="30" fill="${IV}" fill-opacity=".28"/>
      <path d="M650 250 h380 v380 h-380 Z M840 250 V630 M650 440 H1030" fill="none" stroke="#3E5378" stroke-width="12"/>
      <path d="M620 236 h440" stroke="#4A5E84" stroke-width="8" stroke-linecap="round"/>
      <path d="M626 240 q30 200 -6 410 h70 q-30 -210 0 -410 Z M1054 240 q-30 200 6 410 h-70 q30 -210 0 -410 Z" fill="${LAV}" fill-opacity=".22"/>
      <!-- wall shelf with books and a small clock -->
      <rect x="80" y="330" width="300" height="14" rx="3" fill="#3A4C70"/>${books}
      <circle cx="262" cy="304" r="22" fill="#22355A" stroke="#4A5E84" stroke-width="4"/><path d="M262 304 v-12 M262 304 h9" stroke="${IV}" stroke-opacity=".5" stroke-width="3"/>
      ${cal}
      <!-- desk chair behind the customer -->
      <rect x="${chairX - 150}" y="${deskY - 330}" width="300" height="300" rx="60" fill="#2A2E48"/>
      <rect x="${chairX - 18}" y="${deskY - 40}" width="36" height="140" fill="#262A42"/>
      <!-- desk: top, front panel with a drawer, legs -->
      <rect x="40" y="${deskY}" width="1020" height="26" rx="6" fill="#4A4258"/>
      <rect x="40" y="${deskY + 26}" width="1020" height="60" fill="#3A3448"/>
      <rect x="760" y="${deskY + 40}" width="160" height="30" rx="5" fill="none" stroke="#5A5270" stroke-width="4"/><rect x="824" y="${deskY + 50}" width="32" height="8" rx="3" fill="#5A5270"/>
      <rect x="70" y="${deskY + 86}" width="26" height="190" fill="#332E42"/><rect x="1004" y="${deskY + 86}" width="26" height="190" fill="#332E42"/>
      <!-- desk lamp and plant -->
      <path d="M1000 ${deskY} v-10 h60 v10 Z M1030 ${deskY - 10} L990 ${deskY - 120} L1036 ${deskY - 150}" fill="#3E5378" stroke="#3E5378" stroke-width="10" stroke-linejoin="round"/>
      <ellipse cx="1040" cy="${deskY - 130}" rx="80" ry="34" fill="${AMB}" fill-opacity=".10" filter="url(#${g})"/>
      <!-- wooden floor -->
      <rect y="1170" width="${W}" height="${H - 1170}" fill="#262538"/>${planks}
      <rect x="0" y="1160" width="${W}" height="12" fill="#2F3B5A"/>
      ${scrim(sc, 370, 1150, .5)}`;
    const defs = glow(g) + `<linearGradient id="${wd}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1830"/><stop offset="1" stop-color="#1E2D50"/></linearGradient>`;
    return wrapDiv(svg(body, defs));
  }

  return { store, office, home };
})();
