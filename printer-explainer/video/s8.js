// Scene 8 — The rewind (Short 04 = lines 5-8). Printer A $49 + $42/set vs Printer B $119 + $15/set.
// Only the row being spoken is revealed. Columns are labelled (never colour alone). No reframing inside a calculation.
SCENES[8] = function (K, s, CA, P) {
  const { T, Te, A, E, L, beat } = s, S = s.start, U = UI(K, s, P);
  const R = (i) => i * L(1300, 2200), sh = (t, i, dx = 0, dy = 0, z = 1) => [t, L(960, 540) + dx, R(i) + L(540, 960) + dy, z];
  const ndiv = (h) => { const d = document.createElement("div"); d.innerHTML = h; return d.firstElementChild; };
  // record scratch + rewind: scanlines and a reverse sweep, then time "pauses"
  const rw = A(`<div style="width:${L(1920, 1080)}px;height:${L(1080, 1920)}px;background:repeating-linear-gradient(0deg,rgba(255,244,223,.06) 0 3px,transparent 3px 9px)"></div>`, 0, 0, S - .1, { kind: "fade", dur: .1, until: S + 1.4 });
  U.text("t1", "◀◀", L(960, 540), L(420, 620), S - .1, { center: true, kind: "slam", until: S + 1.4 });
  const cu = CA.customer({ receipt: false });
  U.node(cu, L(1500, 700), L(420, 820), S - .1, { kind: "fly", from: [L(-1300, -700), 0], dur: 1.3, until: S + 1.4 });
  K.sfx(S - .15, "buzz", -15); K.sfx(S, "whoosh", -16);
  beat(S - .1, "record scratch and rewind: scanlines, ◀◀, the customer walks backwards out of frame");
  A(`<svg width="170" height="170" viewBox="0 0 170 170"><circle cx="85" cy="85" r="76" fill="#FFF4DF" stroke="#101C30" stroke-width="6"/><path d="M85 85 L85 34 M85 85 L120 100" stroke="#101C30" stroke-width="9" stroke-linecap="round"/></svg>`,
    L(880, 460), L(380, 560), T("pause time"), { kind: "pop", until: T("here are two") - .1 });
  U.text("lbl", "TIME: PAUSED", L(960, 540), L(580, 760), T("pause time"), { center: true, kind: "fade", until: T("here are two") - .1 });
  beat(T("pause time"), "a clock stops: TIME PAUSED");
  const you0 = CA.you({ ex: [[0, "frozen_smile"]] });
  U.node(you0, L(400, 100), L(330, 780), T("you will not"), { kind: "pop", until: T("here are two") - .1, beat: "YOU: frozen smile" });
  // row 0 (same place): the two printers
  const card = (name, price, set) => `<div class="card dark" style="width:${L(620, 380)}px;padding:26px 30px">
    <div class="lbl">${name}</div></div>`;
  U.node(ndiv(card("PRINTER A")), L(200, 60), L(150, 400), T("printer a costs"), { kind: "drop", beat: "PRINTER A card", txt: "PRINTER A" });
  U.node(CA.printer({ w: L(300, 240) }), L(360, 120), L(250, 480), T("printer a costs"), { kind: "drop" });
  A(P.tag("$49", L(56, 44), -5), L(560, 300), L(470, 680), T("fortynine dollars"), { kind: "slam" });
  A(`<div class="t3" style="font-size:${L(40, 32)}px">sets: <span style="color:#FFBC6B">$42</span> each</div>`, L(240, 90), L(640, 800), T("sets cost fortytwo"), { kind: "left" });
  beat(T("fortynine dollars"), "Printer A: $49; replacement sets $42 each", "PRINTER A $49 · sets $42");
  U.node(ndiv(card("PRINTER B")), L(1100, 560), L(150, 400), T("printer b costs"), { kind: "drop", beat: "PRINTER B card", txt: "PRINTER B" });
  U.node(CA.printer({ w: L(300, 240) }), L(1260, 600), L(250, 480), T("printer b costs"), { kind: "drop" });
  A(P.tag("$119", L(56, 44), -5), L(1440, 760), L(470, 680), T("a hundred and nineteen dollars"), { kind: "slam" });
  A(`<div class="t3" style="font-size:${L(40, 32)}px">sets: <span style="color:#FFBC6B">$15</span> each</div>`, L(1140, 570), L(640, 800), T("sets cost fifteen"), { kind: "left" });
  beat(T("a hundred and nineteen dollars"), "Printer B: $119; replacement sets $15 each", "PRINTER B $119 · sets $15");
  U.chip("BOTH EXAMPLES ARE MADE UP", L(960, 540), L(760, 920), T("both examples"), { center: true, style: "background:#FFBC6B", beat: "chip: both examples are made up" });
  // row 1: the table
  const TY = R(1) + L(110, 380);
  U.text("lbl", "HYPOTHETICAL • SAME NUMBER OF REPLACEMENT SETS • OTHER COSTS EXCLUDED", L(160, 60), TY, T("suppose the customer buys no"), { kind: "fade",
    style: L("color:#FFBC6B", "color:#FFBC6B;white-space:normal;width:820px;line-height:1.35;font-size:22px"), beat: "label: Hypothetical • same number of replacement sets • other costs excluded" });
  const cols = L([110, 450, 790, 1130], [60, 250, 450, 660]), cw = L(320, 180), rh = L(118, 135), HY = TY + L(70, 100);
  const cell = (html, c, r, t, o = {}) => A(`<div style="width:${cw}px;text-align:${c ? "right" : "left"};${o.style || ""}">${html}</div>`, cols[c], HY + 70 + r * rh, t, { kind: o.kind || "left" });
  ["REPLACEMENT SETS", "PRINTER A TOTAL", "PRINTER B TOTAL", "AHEAD"].forEach((h, c) =>
    A(`<div class="lbl" style="width:${cw}px;text-align:${c ? "right" : "left"};font-size:${L(24, 18)}px;white-space:normal;line-height:1.2">${h}</div>`, cols[c], HY, T("suppose the customer buys no"), { kind: "fade" }));
  A(`<div style="width:${L(1340, 780)}px;height:3px;background:rgba(255,244,223,.3)"></div>`, cols[0], HY + 58, T("suppose the customer buys no"), { kind: "fade" });
  const big = (v, sum) => `<div style="font:800 ${L(64, 60)}px/1 Inter;color:#FFBC6B;font-variant-numeric:tabular-nums">${v}</div><div style="font:600 ${L(22, 21)}px/1.4 'JetBrains Mono',monospace;color:rgba(255,244,223,.7)">${sum}</div>`;
  const rows = [
    ["0", "buys no", ["$49", "49"], "printer a costs fortynine", ["$119", "119"], "printer b costs a hundred and nineteen", "A by $70", "you win by"],
    ["1", "buys one", ["$91", "49 + 42"], "printer a now", ["$134", "119 + 15"], "printer b costs a hundred and thirtyfour", "A by $43", "you are still"],
    ["2", "buys two", ["$133", "49 + 2×42"], "printer a costs a hundred and thirtythree", ["$149", "119 + 2×15"], "printer b costs a hundred and fortynine", "A by $16", "the gap shrinks"],
    ["3", "buys three", ["$175", "49 + 3×42"], "printer a costs a hundred and seventyfive", ["$164", "119 + 3×15"], "printer b costs a hundred and sixtyfour", "B by $11", "the cheap printer"],
  ];
  rows.forEach(([n, ph0, a, pha, b, phb, ah, phah], r) => {
    const t0 = T("customer " + ph0), k = r === 0 ? 1 : 0;
    cell(`<div style="font:800 ${L(64, 52)}px/1 Inter">${n}</div>`, 0, r, t0, { kind: "pop" });
    cell(big(...a), 1, r, T(pha, k)); K.sfx(T(pha, k), "tick", -16);
    cell(big(...b), 2, r, T(phb, k)); K.sfx(T(phb, k), "tick", -16);
    cell(`<div style="font:800 ${L(40, 30)}px/1 Inter;color:${r === 3 ? "#FF7A6B" : "#67E8BB"};margin-top:14px">${ah}</div>`, 3, r, T(phah), { kind: "pop" });
    beat(t0, `row ${n} sets appears (only the row being spoken)`, `${n} replacement sets`);
    beat(T(pha, k), `Printer A with ${n} sets: ${a[1]} = ${a[0]}`, `${a[0]}`);
    beat(T(phb, k), `Printer B with ${n} sets: ${b[1]} = ${b[0]}`, `${b[0]}`);
    beat(T(phah), `gap: ${ah}`, ah);
  });
  const you = CA.you({ ex: [[0, "confident"], [T("very sad"), "frozen_smile"], [T("you are still"), "confident"], [T("the gap shrinks"), "calculating"], [T("the cheap printer"), "offended"]], sweat: [[0, false], [T("begin to sweat"), true]] });
  U.node(you, L(1530, 700), R(1) + L(560, 1400), T("suppose the customer buys no"), { kind: "pop", until: L(1e9, T("suppose the customer buys no") + .01) });
  beat(T("begin to sweat"), "YOU begins to sweat");
  U.stamp("THE CHEAP PRINTER LOST", L(520, 120), HY + 70 + 3 * rh + L(110, 95), T("the cheap printer"), { rot: -3, style: L("font-size:60px", "font-size:42px") });
  // row 2: why it lost; the receipt; the phone
  const CY = R(2);
  U.chip("PRINTER A: UNCHANGED", L(160, 60), CY + L(140, 400), T("not because it"), { beat: "Printer A unchanged; cartridges stack up beside it" });
  U.node(CA.printer({ w: L(300, 260) }), L(160, 60), CY + L(240, 480), T("not because it"), { kind: "pop" });
  for (let i = 0; i < 3; i++) U.node(ndiv(`<div>${P.cart42(L(110, 90), "")}</div>`), L(500 + i * 130, 360 + i * 110), CY + L(260, 500), T("kept buying") + i * .3, { kind: "drop" });
  const cu2 = CA.customer({ ex: [[0, "neutral"], [T("the receipt gets longer"), "surprised"]] });
  U.node(cu2, L(1000, 60), CY + L(380, 680), T("because the customer"), { kind: "pop", beat: "the customer, receipt in hand" });
  beat(T("the receipt gets longer"), "the receipt gets longer: two more ink sets and a $175 total", "INK SET $42.00 ×2 · TOTAL $175.00");
  const you2 = CA.you({ ex: [[0, "calculating"]], pose: [[0, "side"], [T("hold up your phone"), "up"]] });
  U.node(you2, L(1480, 560), CY + L(380, 680), T("because the customer"), { kind: "pop", until: L(1e9, T("hold up your phone") - .05) });
  const ph = P.phone(L(280, 300), [[T("hold up your phone"), "49"], [T("to calculate"), "+ 42"], [T("to calculate") + .2, "+ 42"], [T("to calculate") + .4, "+ 42"], [T("the crack runs"), "= 175", "color:#67E8BB"]],
    { crack: "M10 120 L40 132 L52 150 L90 162" });
  U.node(ph, L(1540, 470), CY + L(110, 380), T("hold up your phone"), { kind: "drop", rot: 4, beat: "the cracked phone calculates 49 + 42 + 42 + 42 = 175", txt: "49 + 42 + 42 + 42 = 175" });
  { const pw = L(280, 300), px = L(1540, 470), py = CY + L(110, 380); U.ring(px + pw * .38, py + pw * 1.85 * .6, pw * .5, pw * 1.85 * .28, T("through the plus"), { color: "#FF7A6B" }); }
  beat(T("through the plus"), "the crack runs straight through the plus signs (ring)");
  // row 3: the two prices
  const DY = R(3);
  U.node(ndiv(P.tag("PRICE ON THE SHELF", L(60, 44), -3)), L(260, 80), DY + L(260, 500), T("only one of the prices"), { kind: "slam", beat: "two price tags: price on the shelf / price of continuing to use it" });
  U.node(ndiv(P.tag("PRICE OF CONTINUING TO USE IT", L(60, 40), 2)), L(260, 80), DY + L(520, 760), T("the other is"), { kind: "slam" });
  K.sfx(T("only one of the prices"), "stamp", -15); K.sfx(T("the other is"), "stamp", -15);
  s.shots([sh(S, 0), sh(T("suppose the customer buys no") - .3, 1), sh(T("not because it") - .25, 2), sh(T("this is why") - .2, 3)]);
};
