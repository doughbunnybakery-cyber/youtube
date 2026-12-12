// Cast (silent; only NARRATOR speaks). Fixed geometry in 1080p pixels; outline 4 px x scale. All characters use ONE
// uniform scale (CAST_SCALE) in wide and vertical pages, so proportions never drift between exports.
// Every builder returns a DOM node; expression / pose / prop state is a pure function of t via K.tick.
window.CAST = function (K) {
  const NAVY = "#101C30", IV = "#FFF4DF", MINT = "#67E8BB", AMB = "#FFBC6B", LAV = "#C6B9FF", OFF = "#F3EEE4";
  const O = `stroke="${NAVY}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`;
  const SC = window.CAST_SCALE || 1.25;
  const pick = (sched, t, d) => { let v = d; for (const [a, x] of sched) if (t >= a) v = x; return v; };
  const show = (root, cls, val) => root.querySelectorAll(`[data-${cls}]`).forEach((g) => (g.style.display = g.dataset[cls] === val ? "" : "none"));
  const eyes = (pts, r = 6.5) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${NAVY}"/>`).join("");
  const brows = (l, w = 6) => l.map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}" fill="none" ${O} stroke-width="${w}"/>`).join("");
  function wrap(svg, w, h) {
    const d = document.createElement("div"); d.style.cssText = `position:relative;width:${w * SC}px;height:${h * SC}px`;
    d.innerHTML = `<div style="position:absolute;left:0;top:0;width:${w}px;height:${h}px;transform:scale(${SC});transform-origin:0 0">${svg}</div>`;
    return d;
  }
  // ---------------- YOU ----------------
  const YF = {
    confident:       { e: [[-24, -4], [24, -4]], b: [[-36, -26, -12, -30], [12, -32, 36, -24]], m: "M-20 24 Q4 38 26 18", tilt: -4 },
    frozen_smile:    { e: [[-24, -6], [24, -6]], b: [[-36, -34, -12, -34], [12, -34, 36, -34]], m: "M-28 20 L28 20 Q28 34 0 34 Q-28 34 -28 20 Z M-22 27 L22 27", fill: "#FFFFFF", tilt: 0 },
    offended:        { e: [[-22, -2], [22, -2]], b: [[-36, -22, -12, -34], [12, -34, 36, -22]], m: "M-14 30 Q0 20 14 30", tilt: 6 },
    calculating:     { e: [[-16, -4], [30, -4]], b: [[-34, -22, -10, -20], [14, -34, 38, -28]], m: "M-6 26 L22 24", tilt: -8 },
    quietly_pleased: { e: [[-24, -2], [24, -2]], b: [[-36, -26, -14, -29], [14, -29, 36, -26]], m: "M-12 22 Q0 30 12 22", blush: 1, tilt: 3 },
  };
  const phone = (calc) => `<rect x="0" y="0" width="50" height="86" rx="10" fill="${NAVY}" ${O}/>
    ${calc ? `<rect x="7" y="9" width="36" height="16" rx="3" fill="${MINT}"/>` + [0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${8 + c * 12}" y="${32 + r * 14}" width="9" height="9" rx="2" fill="#2F4470"/>`).join("")).join("") : ""}
    <path d="M8 14 L24 38 L19 44 L42 74" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  const POSE = {
    side: `<path d="M82 232 Q104 300 150 300" fill="none" stroke="${NAVY}" stroke-width="30" stroke-linecap="round"/><path d="M82 232 Q104 300 150 300" fill="none" stroke="${MINT}" stroke-width="22" stroke-linecap="round"/>
      <g transform="translate(140 200) rotate(-8)">${phone(0)}</g><circle cx="152" cy="290" r="15" fill="${IV}" ${O}/>`,
    up: `<path d="M82 236 Q112 268 166 226" fill="none" stroke="${NAVY}" stroke-width="30" stroke-linecap="round"/><path d="M82 236 Q112 268 166 226" fill="none" stroke="${MINT}" stroke-width="22" stroke-linecap="round"/>
      <g transform="translate(150 140) rotate(4)">${phone(1)}</g><circle cx="168" cy="220" r="15" fill="${IV}" ${O}/>`,
    point: `<path d="M82 232 Q104 300 150 300" fill="none" stroke="${NAVY}" stroke-width="30" stroke-linecap="round"/><path d="M82 232 Q104 300 150 300" fill="none" stroke="${MINT}" stroke-width="22" stroke-linecap="round"/>
      <g transform="translate(140 200) rotate(-8)">${phone(0)}</g><circle cx="152" cy="290" r="15" fill="${IV}" ${O}/>
      <path d="M196 214 Q250 196 300 186" fill="none" stroke="${NAVY}" stroke-width="30" stroke-linecap="round"/><path d="M196 214 Q250 196 300 186" fill="none" stroke="${MINT}" stroke-width="22" stroke-linecap="round"/>
      <circle cx="304" cy="185" r="15" fill="${IV}" ${O}/><path d="M314 182 L336 178" ${O} stroke-width="9"/>`,
    write: `<path d="M82 232 Q104 300 150 300" fill="none" stroke="${NAVY}" stroke-width="30" stroke-linecap="round"/><path d="M82 232 Q104 300 150 300" fill="none" stroke="${MINT}" stroke-width="22" stroke-linecap="round"/>
      <g transform="translate(140 200) rotate(-8)">${phone(0)}</g><circle cx="152" cy="290" r="15" fill="${IV}" ${O}/>
      <path d="M200 214 Q250 170 270 120" fill="none" stroke="${NAVY}" stroke-width="30" stroke-linecap="round"/><path d="M200 214 Q250 170 270 120" fill="none" stroke="${MINT}" stroke-width="22" stroke-linecap="round"/>
      <circle cx="272" cy="114" r="15" fill="${IV}" ${O}/><path d="M276 104 L292 76" stroke="${NAVY}" stroke-width="10" stroke-linecap="round"/>`,
  };
  function youSVG() {
    const faces = Object.entries(YF).map(([k, f]) => `<g data-ex="${k}" transform="rotate(${f.tilt})">
      ${f.blush ? `<ellipse cx="-38" cy="14" rx="11" ry="6" fill="#F4A9A0" opacity=".6"/><ellipse cx="38" cy="14" rx="11" ry="6" fill="#F4A9A0" opacity=".6"/>` : ""}
      ${eyes(f.e)}${brows(f.b)}<path d="${f.m}" fill="${f.fill || "none"}" ${O}/></g>`).join("");
    return `<svg width="260" height="360" viewBox="0 0 260 360" style="overflow:visible">
      <rect x="45" y="160" width="170" height="190" rx="48" fill="${MINT}" ${O}/>
      ${Object.entries(POSE).map(([k, p]) => `<g data-pose="${k}">${p}</g>`).join("")}
      <g class="head" transform="translate(130 92)"><circle cx="0" cy="0" r="72" fill="${IV}" ${O}/><g class="sweat" style="display:none"><path d="M58 -30 Q66 -14 58 -6 Q50 -14 58 -30 Z" fill="#9FD8FF" ${O} stroke-width="3"/></g>${faces}</g></svg>`;
  }
  // you(x, y, parentAnno, {ex:[[t,expr]], pose:[[t,pose]], sweat:[[t,bool]]})
  function you(o = {}) {
    const d = wrap(youSVG(), 260, 360);
    K.tick((t) => { show(d, "ex", pick(o.ex || [], t, "confident")); show(d, "pose", pick(o.pose || [], t, "side"));
      d.querySelector(".sweat").style.display = pick(o.sweat || [], t, false) ? "" : "none";
      const b = o.bob ? Math.sin(t * 2.1) * 2 : 0; d.firstElementChild.style.transform = `scale(${SC}) translateY(${b}px)`; });
    return d;
  }
  // ---------------- BOSS ----------------
  const BF = {
    neutral: { e: [[-24, -2], [24, -2]], b: [[-38, -26, -12, -26], [12, -26, 38, -26]], m: "M-16 26 L16 26" },
    raised:  { e: [[-24, -2], [24, -4]], b: [[-38, -24, -12, -24], [12, -40, 38, -46]], m: "M-16 26 L16 24" },
    flat:    { lids: 1, b: [[-38, -22, -12, -20], [12, -20, 38, -22]], m: "M-18 28 L18 28" },
    stern:   { e: [[-24, 0], [24, 0]], b: [[-38, -30, -12, -18], [12, -18, 38, -30]], m: "M-16 30 Q0 22 16 30" },
  };
  function boss(o = {}) {
    const faces = Object.entries(BF).map(([k, f]) => `<g data-ex="${k}">${f.lids ? `<path d="M-32 -2 L-14 -2 M14 -2 L32 -2" ${O} stroke-width="6"/>` : eyes(f.e)}${brows(f.b, 8)}<path d="${f.m}" fill="none" ${O}/></g>`).join("");
    const svg = `<svg width="260" height="360" viewBox="0 0 260 360" style="overflow:visible">
      <rect x="45" y="160" width="170" height="190" rx="48" fill="${LAV}" ${O}/>
      <g class="clip" style="transform-origin:120px 300px">
        <rect x="70" y="196" width="104" height="130" rx="10" fill="${IV}" ${O}/><rect x="100" y="186" width="44" height="20" rx="6" fill="${NAVY}"/>
        <path d="M86 236 L156 236 M86 258 L150 258 M86 280 L140 280" stroke="#8C94A8" stroke-width="5" stroke-linecap="round"/>
        <circle cx="76" cy="300" r="15" fill="${IV}" ${O}/><circle cx="168" cy="296" r="15" fill="${IV}" ${O}/></g>
      <g transform="translate(130 92)"><circle cx="0" cy="-78" r="16" fill="${NAVY}"/><circle cx="0" cy="0" r="72" fill="${IV}" ${O}/>${faces}</g></svg>`;
    const d = wrap(svg, 260, 360), clip = d.querySelector(".clip");
    K.tick((t) => { show(d, "ex", pick(o.ex || [], t, "neutral"));
      let r = 0, y = 0; for (const tp of o.taps || []) { const q = t - tp; if (q >= 0 && q < .3) { r = -9 * Math.sin(q / .3 * Math.PI); y = -10 * Math.sin(q / .3 * Math.PI); } }
      clip.style.transform = `translateY(${y}px) rotate(${r}deg)`; });
    (o.taps || []).forEach((tp) => K.sfx(tp + .08, "tick", -16));
    return d;
  }
  // ---------------- CUSTOMER ----------------
  const CF = {
    neutral: { e: [[-24, -2], [24, -2]], b: [[-36, -28, -12, -28], [12, -28, 36, -28]], m: "M-14 26 Q0 32 14 26" },
    squint:  { lids: 1, b: [[-36, -22, -12, -26], [12, -26, 36, -22]], m: "M-14 28 L14 28" },
    pleased: { e: [[-24, -2], [24, -2]], b: [[-36, -30, -12, -32], [12, -32, 36, -30]], m: "M-18 22 Q0 38 18 22" },
    surprised: { e: [[-24, -4], [24, -4]], b: [[-36, -36, -12, -38], [12, -38, 36, -36]], m: "M-8 26 Q0 16 8 26 Q0 36 -8 26 Z" },
  };
  // receipt lines: window.RCPT = [[t, "TEXT"], ...] (shared: ONE receipt across the episode)
  function customer(o = {}) {
    const faces = Object.entries(CF).map(([k, f]) => `<g data-ex="${k}">${f.lids ? `<path d="M-32 -2 L-16 -2 M16 -2 L32 -2" ${O} stroke-width="5"/>` : eyes(f.e, 6)}${brows(f.b)}<path d="${f.m}" fill="none" ${O}/></g>`).join("");
    const svg = `<svg width="260" height="360" viewBox="0 0 260 360" style="overflow:visible">
      <rect x="45" y="160" width="170" height="190" rx="48" fill="${AMB}" ${O}/>
      <path d="M182 230 Q222 214 230 172" fill="none" stroke="${NAVY}" stroke-width="30" stroke-linecap="round"/><path d="M182 230 Q222 214 230 172" fill="none" stroke="${AMB}" stroke-width="22" stroke-linecap="round"/>
      <g transform="translate(130 92)"><circle cx="0" cy="0" r="72" fill="${IV}" ${O}/>${faces}
        <rect x="-44" y="-20" width="36" height="32" rx="6" fill="none" ${O}/><rect x="8" y="-20" width="36" height="32" rx="6" fill="none" ${O}/><path d="M-8 -6 L8 -6" ${O}/></g>
      </svg>`;
    const d = wrap(svg, 260, 360);
    let r = null;
    if (o.receipt !== false) {
      r = document.createElement("div"); r.className = "rcpt";
      r.style.cssText = `position:absolute;left:${(230 - 82) * SC}px;top:${176 * SC}px;width:178px;font-size:15px;line-height:1.3;padding:10px 10px 16px;transform-origin:50% 0`;
      d.appendChild(r);
      const hd = document.createElement("div"); hd.style.cssText = `position:absolute;left:${(230 - 15) * SC}px;top:${(170 - 15) * SC}px;width:${30 * SC}px;height:${30 * SC}px;border-radius:50%;background:${IV};box-shadow:0 0 0 ${4 * SC}px ${NAVY}`;
      d.appendChild(hd);
    }
    K.tick((t) => { show(d, "ex", pick(o.ex || [], t, "neutral"));
      if (r) { const ls = (window.RCPT || []).filter(([a]) => t >= a).map(([, x]) => x); r.textContent = ls.length ? ls.join("\n") : " "; r.style.display = ls.length ? "" : "none"; } });
    return d;
  }
  // ---------------- PRINTER ----------------
  // o.lcd: [[t, text]], o.whir: [[t0, t1]], o.feed: [[t, label]] (a sheet slides out), o.w (px)
  function printer(o = {}) {
    const w = o.w || 340, h = w * .62;
    const d = document.createElement("div"); d.style.cssText = `position:relative;width:${w}px;height:${h}px`;
    d.innerHTML = `<div class="pb" style="position:absolute;inset:0"><svg width="${w}" height="${h}" viewBox="0 0 340 210" style="overflow:visible">
      <path d="M60 10 L280 10 L270 50 L70 50 Z" fill="#E4DDD0" ${O}/>
      <rect x="10" y="46" width="320" height="150" rx="22" fill="${OFF}" ${O}/>
      <rect x="60" y="150" width="220" height="16" rx="6" fill="#C9C1B2" ${O} stroke-width="3"/>
      <rect x="226" y="72" width="80" height="38" rx="6" fill="#0B1424" ${O} stroke-width="3"/>
      <circle cx="40" cy="80" r="8" fill="${MINT}" ${O} stroke-width="3"/></svg>
      <div class="lcd" style="position:absolute;left:${232 / 340 * w}px;top:${77 / 210 * h}px;width:${68 / 340 * w}px;height:${28 / 210 * h}px;font:700 ${11 / 340 * w}px/${28 / 210 * h}px 'JetBrains Mono',monospace;color:${MINT};text-align:center;overflow:hidden"></div></div>
      <div class="sheet" style="position:absolute;left:${80 / 340 * w}px;top:${158 / 210 * h}px;width:${180 / 340 * w}px;height:0;background:#FFFFFF;box-shadow:0 0 0 3px ${NAVY};border-radius:3px;overflow:hidden;font:700 ${16 / 340 * w}px/1.3 Inter;color:${NAVY};text-align:center;display:none"></div>`;
    const pb = d.querySelector(".pb"), lcd = d.querySelector(".lcd"), sheet = d.querySelector(".sheet");
    K.tick((t) => {
      lcd.textContent = pick(o.lcd || [], t, "READY");
      let sx = 0; for (const [a, b] of o.whir || []) if (t >= a && t <= b) sx = Math.sin(t * 90) * 2.2 + Math.sin(t * 37) * 1.2;
      pb.style.transform = `translate(${sx}px, ${Math.abs(sx) * .3}px)`;
      const f = (o.feed || []).filter(([a]) => t >= a).pop();
      if (f) { const p = K.out((t - f[0]) / 1.2); sheet.style.display = ""; sheet.style.height = (p * 1.05 * w * .5) + "px"; sheet.textContent = f[1]; sheet.style.paddingTop = "8px"; }
      else sheet.style.display = "none";
    });
    (o.whir || []).forEach(([a, b]) => K.sfx(a, "print", -16));
    return d;
  }
  return { you, boss, customer, printer, SC };
};
