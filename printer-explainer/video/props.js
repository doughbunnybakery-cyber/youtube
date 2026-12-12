// Original vector props (no brands, no logos). Static ones return HTML strings; animated ones take K and return nodes.
window.PROPS = function (K) {
  const NAVY = "#101C30", IV = "#FFF4DF", MINT = "#67E8BB", AMB = "#FFBC6B", LAV = "#C6B9FF", OFF = "#F3EEE4", RED = "#FF7A6B";
  const O = (w = 4) => `stroke="${NAVY}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const lerpSched = (s, t, d) => { if (!s.length || t < s[0][0]) return d;
    for (let i = s.length - 1; i >= 0; i--) if (t >= s[i][0]) { const p = i ? s[i - 1][1] : d; return p + (s[i][1] - p) * K.io((t - s[i][0]) / .45); } return d; };
  const node = (h) => { const d = document.createElement("div"); d.innerHTML = h; return d; };
  const P = {};
  P.trophy = (w = 200, label = "BEST PRICE") => `<svg width="${w}" height="${w * 1.25}" viewBox="0 0 200 250" style="overflow:visible">
    <path d="M50 20 L150 20 L146 90 Q140 130 100 136 Q60 130 54 90 Z" fill="${AMB}" ${O()}/>
    <path d="M50 36 Q14 36 18 66 Q22 92 56 96 M150 36 Q186 36 182 66 Q178 92 144 96" fill="none" ${O(6)}/>
    <rect x="86" y="136" width="28" height="44" fill="${AMB}" ${O()}/><rect x="48" y="180" width="104" height="40" rx="8" fill="${IV}" ${O()}/>
    <text x="100" y="207" text-anchor="middle" font-family="Inter" font-weight="800" font-size="17" fill="${NAVY}" letter-spacing="1">${label}</text>
    <path d="M78 52 L84 74" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity=".7"/></svg>`;
  P.cart = (w = 300) => `<svg width="${w}" height="${w * .8}" viewBox="0 0 300 240" style="overflow:visible">
    <path d="M10 30 L50 30 L80 170 L250 170" fill="none" ${O(8)}/><path d="M56 60 L280 60 L258 140 L74 140 Z" fill="#2A4070" ${O(6)}/>
    <path d="M110 60 L116 140 M160 60 L162 140 M210 60 L206 140" ${O(4)}/><circle cx="100" cy="206" r="20" fill="${IV}" ${O(5)}/><circle cx="226" cy="206" r="20" fill="${IV}" ${O(5)}/></svg>`;
  // replacement-ink cartridge with an amber price tag (prices are amber)
  P.cart42 = (w = 180, price = "$42", o = {}) => `<div style="position:relative;width:${w}px;height:${w * 1.15}px">
    <svg width="${w}" height="${w * 1.15}" viewBox="0 0 180 207" style="overflow:visible">
      <rect x="20" y="30" width="140" height="160" rx="16" fill="${o.fill || "#2F4470"}" ${O(5)}/><rect x="40" y="10" width="100" height="28" rx="8" fill="#22365C" ${O(5)}/>
      <rect x="38" y="70" width="104" height="60" rx="8" fill="${IV}" ${O(4)}/><text x="90" y="108" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="${NAVY}">INK</text>
      <circle cx="58" cy="160" r="9" fill="${MINT}" ${O(3)}/><circle cx="90" cy="160" r="9" fill="${LAV}" ${O(3)}/><circle cx="122" cy="160" r="9" fill="${AMB}" ${O(3)}/></svg>
    ${price ? `<div style="position:absolute;right:${-w * .35}px;top:${-w * .08}px;transform:rotate(8deg);background:${AMB};color:${NAVY};font:800 ${w * .26}px/1 Inter;padding:${w * .05}px ${w * .08}px;border-radius:${w * .05}px;box-shadow:0 0 0 4px ${NAVY}">${price}</div>` : ""}</div>`;
  P.tag = (txt, fs = 64, rot = -6) => `<div style="transform:rotate(${rot}deg);background:${AMB};color:${NAVY};font:800 ${fs}px/1 Inter;padding:${fs * .2}px ${fs * .32}px;border-radius:${fs * .18}px;box-shadow:0 0 0 5px ${NAVY},0 12px 20px rgba(0,0,0,.35)">${txt}</div>`;
  P.shelf = (w = 900) => `<div style="width:${w}px;height:26px;background:#4A5F8A;border-radius:6px;box-shadow:0 0 0 4px ${NAVY},0 14px 0 rgba(0,0,0,.25)"></div>`;
  P.box = (w, h, label, sub = "") => `<div style="width:${w}px;height:${h}px;box-sizing:border-box;border:4px solid ${NAVY};border-radius:18px;background:${IV};color:${NAVY};display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 30px/1.1 Inter;letter-spacing:2px;text-align:center;white-space:normal">${label}${sub ? `<div style="font:600 20px/1.2 Inter;letter-spacing:0;margin-top:8px;color:#3A4A66">${sub}</div>` : ""}</div>`;
  P.warn = (w = 70) => `<svg width="${w}" height="${w * .9}" viewBox="0 0 100 90"><path d="M50 6 L94 84 L6 84 Z" fill="${AMB}" ${O(6)}/><path d="M50 32 L50 56" ${O(9)}/><circle cx="50" cy="70" r="5" fill="${NAVY}"/></svg>`;
  P.calendar = (w, title, marks, o = {}) => { // marks: array of 28 booleans (printing days)
    const c = w / 7 - 6;
    return `<div style="width:${w}px;background:${IV};border:4px solid ${NAVY};border-radius:18px;padding:14px 14px 18px;box-sizing:border-box;color:${NAVY}">
      <div style="font:800 26px/1 Inter;letter-spacing:3px;text-align:center;margin-bottom:12px">${title}</div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px">${marks.map((m) => `<div style="height:${c * .8}px;border-radius:6px;background:${m ? (o.col || "#2F4470") : "#E8DFCC"};display:flex;align-items:center;justify-content:center;color:${IV};font:800 16px Inter">${m ? "PRINT" : ""}</div>`).join("")}</div></div>`; };
  // big cracked phone used as a calculator: lines appear at times; the crack runs diagonally across the screen
  P.phone = (w, lines, o = {}) => { // lines: [[t, text, cls]]
    const h = w * 1.85, d = node(`<div style="position:relative;width:${w}px;height:${h}px">
      <div style="position:absolute;inset:0;background:${NAVY};border-radius:${w * .14}px;box-shadow:0 0 0 5px #2C3F66,0 22px 34px rgba(0,0,0,.45)"></div>
      <div style="position:absolute;left:${w * .07}px;top:${w * .1}px;right:${w * .07}px;bottom:${w * .1}px;background:#0A1322;border-radius:${w * .07}px;overflow:hidden">
        <div class="scr" style="position:absolute;left:${w * .06}px;right:${w * .06}px;bottom:${w * .06}px;text-align:right;font:700 ${w * .11}px/1.3 'JetBrains Mono',monospace;color:${IV};white-space:pre"></div></div>
      <svg style="position:absolute;left:0;top:0;overflow:visible" width="${w}" height="${h}" viewBox="0 0 100 185" preserveAspectRatio="none">
        <path d="${o.crack || "M18 16 L44 66 L38 76 L70 128 L66 140 L86 172"}" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" style="stroke-width:4px"/>
        <path d="M44 66 L58 60 M70 128 L80 122" fill="none" stroke="#FFFFFF" stroke-width="3" vector-effect="non-scaling-stroke" opacity=".8"/></svg></div>`);
    const scr = d.querySelector(".scr");
    K.tick((t) => { scr.innerHTML = lines.filter(([a]) => t >= a).map(([, x, c]) => `<div style="${c || ""}">${x}</div>`).join(""); });
    lines.forEach(([a]) => K.sfx(a, "tick", -18));
    return d.firstElementChild; };
  // The sign. o.big: big price text; o.old: struck old price; o.second: [[t, scale]] for the tiny "$42 ink" line
  // o.flip: time the sign turns around to its honest back side (both prices same size + the "depends on" note)
  P.sign = (o = {}) => {
    const w = o.w || 560, h = w * .74, d = node(`<div style="position:relative;width:${w}px;height:${h}px;perspective:1600px">
      <div class="face" style="position:absolute;inset:0;background:${IV};border:6px solid ${NAVY};border-radius:24px;color:${NAVY};box-shadow:0 18px 30px rgba(0,0,0,.4)">
        <div style="position:absolute;left:0;right:0;top:${h * .07}px;text-align:center;font:800 ${w * .06}px/1 Inter;letter-spacing:${w * .008}px">PRINTER</div>
        <div class="old" style="position:absolute;left:0;right:0;top:${h * .2}px;text-align:center;font:800 ${w * .09}px/1 Inter;color:#7B8396"></div>
        <div class="big" style="position:absolute;left:0;right:0;top:${h * .38}px;text-align:center;font:900 ${w * .27}px/1 Inter;letter-spacing:-${w * .008}px"></div>
        <div class="sec" style="position:absolute;right:${w * .05}px;bottom:${h * .06}px;transform-origin:100% 100%;font:700 ${w * .05}px/1 'JetBrains Mono',monospace;color:${NAVY}">replacement ink $42</div></div>
      <div class="back" style="position:absolute;inset:0;background:${IV};border:6px solid ${NAVY};border-radius:24px;color:${NAVY};box-shadow:0 18px 30px rgba(0,0,0,.4);display:none">
        <div style="position:absolute;left:${w * .07}px;top:${h * .08}px;font:800 ${w * .05}px/1 Inter;letter-spacing:3px">PRINTER</div>
        <div style="position:absolute;right:${w * .07}px;top:${h * .05}px;font:900 ${w * .11}px/1 Inter">$49</div>
        <div style="position:absolute;left:${w * .07}px;top:${h * .3}px;font:800 ${w * .05}px/1 Inter;letter-spacing:3px">REPLACEMENT INK</div>
        <div class="sec2" style="position:absolute;right:${w * .07}px;top:${h * .27}px;transform-origin:100% 50%;font:900 ${w * .11}px/1 Inter">$42</div>
        <div style="position:absolute;left:${w * .07}px;right:${w * .07}px;top:${h * .5}px;font:600 ${w * .038}px/1.3 Inter;white-space:normal;color:#2A3A58">How much ink you need depends on what you print, how you use the printer, and how the model handles maintenance.</div></div></div>`);
    const root = d.firstElementChild, face = root.querySelector(".face"), back = root.querySelector(".back"), sec = root.querySelector(".sec"), sec2 = root.querySelector(".sec2");
    const big = root.querySelector(".big"), old = root.querySelector(".old");
    K.tick((t) => {
      const b = (o.big || []).filter(([a]) => t >= a).pop(); big.textContent = b ? b[1] : "";
      const ol = (o.old || []).filter(([a]) => t >= a).pop(); old.innerHTML = ol ? `<s style="text-decoration-thickness:6px">${ol[1]}</s>` : "";
      sec.style.transform = `scale(${lerpSched(o.second || [], t, 1)})`;
      sec2.style.transform = `scale(${lerpSched(o.second2 || [], t, 1)})`;
      if (o.flip != null) { const p = K.clamp((t - o.flip) / .6), r = p * 180; const backOn = p >= .5;
        face.style.display = backOn ? "none" : ""; back.style.display = backOn ? "" : "none";
        root.style.transform = `rotateY(${backOn ? r - 180 : r}deg)`; }
    });
    return root; };
  // print-head diagram ("Some inkjets", simplified): cartridge -> head -> page (droplets) and -> maintenance path
  P.headDiagram = (o = {}) => { const d = node(`<svg width="900" height="560" viewBox="0 0 900 560" style="overflow:visible">
      <rect x="60" y="40" width="200" height="190" rx="22" fill="#2F4470" ${O(5)}/><text x="160" y="146" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="${IV}">INK</text>
      <path d="M260 135 L380 135" ${O(10)} stroke="${MINT}"/><path d="M260 135 L380 135" fill="none" stroke="${NAVY}" stroke-width="16" opacity=".0"/>
      <rect x="380" y="80" width="250" height="110" rx="18" fill="${IV}" ${O(5)}/><text x="505" y="145" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="${NAVY}">PRINTHEAD</text>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${418 + i * 32}" y="190" width="14" height="18" rx="3" fill="${NAVY}"/>`).join("")}
      <g class="drops">${[0, 1, 2, 3, 4, 5].map((i) => `<circle class="dp" data-i="${i}" cx="${425 + i * 32}" cy="230" r="7" fill="#2F4470"/>`).join("")}</g>
      <rect x="380" y="330" width="250" height="200" rx="8" fill="#FFFFFF" ${O(5)}/><text x="505" y="510" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="${NAVY}">THE PAGE</text>
      <path class="pageink" d="M410 370 L600 370 M410 405 L580 405 M410 440 L560 440" stroke="#2F4470" stroke-width="12" stroke-linecap="round"/>
      <g class="clog"><circle cx="553" cy="200" r="26" fill="none" stroke="${RED}" stroke-width="7"/><path d="M535 182 L571 218" stroke="${RED}" stroke-width="7"/></g>
      <path class="mpath" d="M630 135 L740 135 Q780 135 780 175 L780 330" fill="none" stroke="${LAV}" stroke-width="12" stroke-linecap="round" stroke-dasharray="1 26"/>
      <rect x="690" y="330" width="180" height="120" rx="16" fill="${LAV}" ${O(5)}/><text x="780" y="384" text-anchor="middle" font-family="Inter" font-weight="800" font-size="22" fill="${NAVY}">MAINTENANCE</text>
      <text x="780" y="414" text-anchor="middle" font-family="Inter" font-weight="700" font-size="20" fill="${NAVY}">(cleaning)</text></svg>`);
    const sv = d.firstElementChild, drops = [...sv.querySelectorAll(".dp")], clog = sv.querySelector(".clog"), mp = sv.querySelector(".mpath"), pi = sv.querySelector(".pageink");
    K.tick((t) => {
      drops.forEach((c, i) => { const on = t >= (o.drops || 1e9) && !(t >= (o.clog || 1e9) && t < (o.clean || 1e9) && i === 4);
        const ph = ((t * 1.6 + i * .17) % 1); c.setAttribute("cy", 220 + ph * 110); c.style.opacity = on ? (1 - ph * .4) : 0; });
      clog.style.opacity = t >= (o.clog || 1e9) && t < (o.clean || 1e9) + .8 ? 1 : 0;
      mp.style.opacity = t >= (o.clean || 1e9) ? 1 : 0; mp.style.strokeDashoffset = -t * 40; mp.setAttribute("stroke-dasharray", "14 16");
      pi.style.opacity = t >= (o.drops || 1e9) ? 1 : .0;
    });
    return sv; };
  // horizontal ink bar split into labelled parts (never colour alone: each part has a label)
  P.inkBar = (w, page, label) => `<div style="width:${w}px;color:${IV}">
    <div style="font:700 24px/1 Inter;letter-spacing:2px;margin-bottom:10px">${label}</div>
    <div style="display:flex;height:58px;border:4px solid ${IV};border-radius:12px;overflow:hidden;font:800 20px/58px Inter;letter-spacing:1px;color:${NAVY}">
      <div style="width:${page * 100}%;background:${MINT};text-align:center">PAGE</div>
      <div style="flex:1;background:repeating-linear-gradient(135deg,${LAV} 0 14px,#B3A5F5 14px 28px);text-align:center">MAINTENANCE</div></div></div>`;
  P.carton = (w = 420) => `<svg width="${w}" height="${w * 1.05}" viewBox="0 0 420 440" style="overflow:visible">
    <path d="M40 90 L300 90 L380 40 L120 40 Z" fill="#E4DDD0" ${O(5)}/><path d="M300 90 L380 40 L380 360 L300 410 Z" fill="#CFC6B5" ${O(5)}/>
    <rect x="40" y="90" width="260" height="320" fill="${IV}" ${O(5)}/>
    <rect x="62" y="120" width="216" height="60" rx="8" fill="#2F4470" ${O(4)}/><text x="170" y="160" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="${IV}">INK</text>
    <text x="170" y="236" text-anchor="middle" font-family="Inter" font-weight="800" font-size="23" fill="${NAVY}" letter-spacing="1">ESTIMATED YIELD</text>
    <text x="170" y="300" text-anchor="middle" font-family="Inter" font-weight="900" font-size="56" fill="${NAVY}">~ ??? pp*</text>
    <text x="170" y="350" text-anchor="middle" font-family="Inter" font-weight="600" font-size="17" fill="#3A4A66">*under test conditions</text></svg>`;
  P.tank = (w = 380) => `<svg width="${w}" height="${w * .9}" viewBox="0 0 380 340" style="overflow:visible">
    <rect x="20" y="120" width="340" height="190" rx="24" fill="${OFF}" ${O(5)}/>
    ${[0, 1, 2, 3].map((i) => `<rect x="${44 + i * 76}" y="40" width="56" height="170" rx="10" fill="#FFFFFF" ${O(4)}/><rect x="${48 + i * 76}" y="${110 + i * 12}" width="48" height="${96 - i * 12}" rx="6" fill="${["#2F4470", MINT, LAV, AMB][i]}"/>`).join("")}
    <path d="M300 10 L330 10 L330 30 L312 52 L300 40 Z" fill="#2F4470" ${O(4)}/>
    <text x="190" y="280" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="${NAVY}" letter-spacing="2">REFILLABLE TANKS</text></svg>`;
  P.razor = (w = 520) => `<svg width="${w}" height="${w * .5}" viewBox="0 0 520 260" style="overflow:visible">
    <rect x="30" y="140" width="300" height="44" rx="22" fill="${OFF}" ${O(5)}/><rect x="320" y="70" width="40" height="190" rx="12" fill="#C9C1B2" ${O(5)}/>
    <rect x="350" y="80" width="140" height="170" rx="12" fill="#9FB4D8" ${O(5)}/><path d="M362 104 L478 104 M362 134 L478 134 M362 164 L478 164 M362 194 L478 194 M362 224 L478 224" stroke="${NAVY}" stroke-width="4"/></svg>`;
  return P;
};
