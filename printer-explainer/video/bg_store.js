// Location backdrop (?bg=store): an illustrated store aisle (printers + ink), original vector, no brands.
// Screen-space layer behind the world, softly blurred and dimmed so cards and captions stay readable;
// it drifts a little with the camera (parallax) so it reads as a place, not a wallpaper.
window.BgStore = function (W, H) {
  const NAVY = "#101C30", IV = "#FFF4DF", MINT = "#67E8BB", AMB = "#FFBC6B", LAV = "#C6B9FF";
  const M = 160, BW = W + 2 * M, BH = H + 2 * M;       // margin for parallax
  const cx = BW / 2, vy = BH * .40;                        // vanishing point
  const s = (z) => 1 / (1 + .55 * z);                      // depth scale, z = 0 (front) .. ~9 (back wall)
  const X = (xf, z) => cx + (xf - cx) * s(z), Y = (yf, z) => vy + (yf - vy) * s(z);
  const q = (pts, fill, extra = "") => `<path d="M${pts.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join(" L")} Z" fill="${fill}" ${extra}/>`;
  const ZB = 9, floorY = BH * 1.02, ceilY = -BH * .1;
  let svg = "";
  // walls, ceiling, floor
  svg += `<rect width="${BW}" height="${BH}" fill="#1B2A44"/>`;
  svg += q([[0, ceilY], [BW, ceilY], [X(BW, ZB), Y(ceilY, ZB)], [X(0, ZB), Y(ceilY, ZB)]], "#16223A");
  svg += q([[0, floorY], [BW, floorY], [X(BW, ZB), Y(floorY, ZB)], [X(0, ZB), Y(floorY, ZB)]], "#2A3550");
  // back wall with a doorway glow
  svg += q([[X(0, ZB), Y(ceilY, ZB)], [X(BW, ZB), Y(ceilY, ZB)], [X(BW, ZB), Y(floorY, ZB)], [X(0, ZB), Y(floorY, ZB)]], "#24375A");
  svg += `<rect x="${cx - 40}" y="${Y(floorY, ZB) - 120}" width="80" height="120" fill="#FFE9C2" opacity=".55"/>`;
  // floor tiles (perspective lines) + sheen
  for (let i = -8; i <= 8; i++) { const xf = cx + i * BW * .14; svg += `<path d="M${xf} ${floorY} L${X(xf, ZB)} ${Y(floorY, ZB)}" stroke="#3A4766" stroke-width="2"/>`; }
  for (let z = 0; z < ZB; z += .7) svg += `<path d="M0 ${Y(floorY, z)} L${BW} ${Y(floorY, z)}" stroke="#3A4766" stroke-width="${2 * s(z) + .5}"/>`;
  svg += `<ellipse cx="${cx}" cy="${BH * .82}" rx="${BW * .22}" ry="${BH * .12}" fill="#FFF4DF" opacity=".07"/>`;
  // ceiling light panels
  for (let z = .4; z < ZB; z += 1.3) for (const side of [-1, 1]) {
    const x0 = cx + side * BW * .05, x1 = cx + side * BW * .2, z1 = z + .45;
    svg += q([[X(x0, z), Y(ceilY + 60, z)], [X(x1, z), Y(ceilY + 60, z)], [X(x1, z1), Y(ceilY + 60, z1)], [X(x0, z1), Y(ceilY + 60, z1)]], "#FFF6E2", `opacity="${.9 - z * .05}"`);
  }
  // shelving: both sides, 6 bays deep, 5 levels; boxes on each shelf
  const levels = [floorY - 40, floorY - 330, floorY - 620, floorY - 910, floorY - 1200, floorY - 1490];
  const colors = [IV, "#E9E2D2", MINT, AMB, LAV, "#8FA2C8", IV, AMB];
  let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (const side of [-1, 1]) {
    const xf = cx + side * BW * .40, xb = cx + side * BW * .62;   // shelf face (aisle side) and back
    // shelf body (side panel facing the aisle)
    svg += q([[xb, levels[5] - 60], [xf, levels[5] - 60], [X(xf, ZB - 1), Y(levels[5] - 60, ZB - 1)], [X(xf, ZB - 1), Y(floorY, ZB - 1)], [xf, floorY], [xb, floorY]], "#2B3E63");
    for (let L = 0; L < 5; L++) {
      const yb = levels[L], yt = levels[L + 1] + 40;
      for (let z = 0; z < ZB - 1.2; ) {
        const big = L < 2, w = big ? .7 + rnd() * .3 : .28 + rnd() * .22, h = (yb - yt) * (big ? .78 + rnd() * .15 : .45 + rnd() * .3);
        const c = big ? (rnd() < .7 ? IV : "#E9E2D2") : colors[Math.floor(rnd() * colors.length)];
        const z0 = z + .03, z1 = z + w;
        const box = [[X(xf, z0), Y(yb, z0)], [X(xf, z1), Y(yb, z1)], [X(xf, z1), Y(yb - h, z1)], [X(xf, z0), Y(yb - h, z0)]];
        svg += q(box, c, `stroke="${NAVY}" stroke-width="${3 * s(z)}" stroke-linejoin="round"`);
        // a pictogram band: printer boxes get a printer outline, ink boxes a drop
        const zm = (z0 + z1) / 2, ym = yb - h * .55;
        if (big) svg += q([[X(xf, z0 + w * .25), Y(ym, z0 + w * .25)], [X(xf, z1 - w * .25), Y(ym, z1 - w * .25)], [X(xf, z1 - w * .25), Y(ym - h * .22, z1 - w * .25)], [X(xf, z0 + w * .25), Y(ym - h * .22, z0 + w * .25)]], "#B9C3D6");
        else svg += `<circle cx="${X(xf, zm)}" cy="${Y(ym, zm)}" r="${10 * s(zm)}" fill="${NAVY}" opacity=".7"/>`;
        z = z1;
      }
      // shelf lip + price-tag strip (blank tags, amber)
      svg += q([[X(xf, 0), Y(yb, 0)], [X(xf, ZB - 1), Y(yb, ZB - 1)], [X(xf, ZB - 1), Y(yb + 34, ZB - 1)], [X(xf, 0), Y(yb + 34, 0)]], "#C9CFDB");
      for (let z = .2; z < ZB - 1.3; z += .9) svg += q([[X(xf, z), Y(yb + 6, z)], [X(xf, z + .22), Y(yb + 6, z + .22)], [X(xf, z + .22), Y(yb + 30, z + .22)], [X(xf, z), Y(yb + 30, z)]], AMB);
    }
    // uprights
    for (let z = 0; z <= ZB - 1; z += 1.6) svg += `<path d="M${X(xf, z)} ${Y(levels[5] - 60, z)} L${X(xf, z)} ${Y(floorY, z)}" stroke="#1A2740" stroke-width="${14 * s(z)}"/>`;
  }
  // hanging aisle sign (generic words, no brand)
  const sz = 2.2, sw = 560 * s(sz), sh = 150 * s(sz), sy = Y(ceilY + 520, sz);
  svg += `<path d="M${cx - sw * .35} ${Y(ceilY, sz)} L${cx - sw * .35} ${sy} M${cx + sw * .35} ${Y(ceilY, sz)} L${cx + sw * .35} ${sy}" stroke="#0B1424" stroke-width="4"/>`;
  svg += `<rect x="${cx - sw / 2}" y="${sy}" width="${sw}" height="${sh}" rx="${10 * s(sz)}" fill="${NAVY}" stroke="${MINT}" stroke-width="${5 * s(sz)}"/>
    <text x="${cx}" y="${sy + sh * .62}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${58 * s(sz)}" fill="${IV}" letter-spacing="2">AISLE 7 · PRINTERS &amp; INK</text>`;
  const layer = document.createElement("div");
  layer.id = "bgstore";
  layer.style.cssText = `position:absolute;left:${-M}px;top:${-M}px;width:${BW}px;height:${BH}px;pointer-events:none;filter:blur(5px) saturate(.9);will-change:transform`;
  layer.innerHTML = `<svg width="${BW}" height="${BH}" viewBox="0 0 ${BW} ${BH}">${svg}</svg>
    <div style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(16,28,48,.55), rgba(16,28,48,.35) 45%, rgba(16,28,48,.6))"></div>`;
  const frame = document.getElementById("frame");
  frame.insertBefore(layer, document.getElementById("world"));
  document.getElementById("mat").style.display = "none";
  // parallax: 4% of the camera's travel, clamped to the margin
  window.BGCAM = (tx, ty, z) => {
    const px = M * .9 * Math.sin(tx / (M * 25)), py = M * .9 * Math.sin(ty / (M * 25));
    layer.style.transform = `translate(${px}px, ${py}px) scale(${1 + (z - 1) * .3})`;
  };
};
