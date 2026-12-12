// Scene 7 — The box promise (Short 03 = lines 1-5). ESTIMATED YIELD carton; lab vs home calendars; a map with a missing street.
SCENES[7] = function (K, s, CA, P) {
  const { T, Te, A, L, beat } = s, S = s.start, U = UI(K, s, P);
  const R = (i) => i * L(1300, 2200), sh = (t, i, dx = 0, dy = 0, z = 1) => [t, L(960, 540) + dx, R(i) + L(540, 960) + dy, z];
  const ndiv = (h) => { const d = document.createElement("div"); d.innerHTML = h; return d.firstElementChild; };
  // row 0: the carton
  U.node(ndiv(`<div>${P.carton(L(440, 500))}</div>`), L(240, 200), L(170, 400), S, { kind: "drop", beat: "the ink carton: ESTIMATED YIELD ~ ??? pages*", txt: "ESTIMATED YIELD · *under test conditions" });
  K.sfx(S + .3, "hit", -15);
  U.chip("LOOKS LIKE A PROMISE", L(900, 60), L(330, 950), T("it looks like"), { beat: "chip: looks like a promise" });
  U.stamp("NOT A PROMISE", L(900, 440), L(520, 960), T("it is not one"), { rot: -6, style: L("", "font-size:50px") });
  // row 1: the definition
  U.card(`<div class="lbl" style="color:#101C30">PAGE-YIELD ESTIMATE</div><div style="font:700 ${L(44, 40)}px/1.3 Inter;white-space:normal;width:${L(1300, 760)}px;margin-top:10px">how many pages a cartridge can produce <b>under a particular set of test conditions</b></div>`,
    L(260, 60), R(1) + L(170, 400), T("a pageyield estimate"), { beat: "definition card: page-yield estimate" });
  U.chip("USEFUL AS A ROUGH REFERENCE", L(260, 60), R(1) + L(500, 760), T("it is useful"), { style: "background:#67E8BB", beat: "chip: useful as a rough reference" });
  // row 2: lab vs home (labelled, not colour-coded)
  const lab = Array.from({ length: 28 }, (_, i) => i % 2 === 0), home = Array.from({ length: 28 }, (_, i) => [1, 9, 10, 23].includes(i));
  U.node(ndiv(`<div>${P.calendar(L(560, 400), "THE TEST", lab, {})}</div>`), L(160, 60), R(2) + L(110, 400), T("the test asks"), { kind: "drop", beat: "split: THE TEST calendar (regular printing) vs HOME" });
  U.card(`<div style="font:700 ${L(34, 28)}px/1.3 Inter;white-space:normal;width:${L(500, 360)}px">“What did this cartridge do under those conditions?”</div>`, L(160, 60), R(2) + L(500, 760), T("what did this"), { kind: "left", beat: "quote: the test's question" });
  U.node(ndiv(`<div>${P.calendar(L(560, 400), "YOUR CUSTOMER’S HOUSE", home, { col: "#B9772A" })}</div>`), L(1200, 480), R(2) + L(110, 400), T("your customer is asking"), { kind: "drop", beat: "HOME calendar: irregular printing" });
  U.card(`<div style="font:700 ${L(34, 28)}px/1.3 Inter;white-space:normal;width:${L(500, 360)}px">“What will it do in my house?”</div>`, L(1200, 480), R(2) + L(500, 760), T("what will it"), { kind: "left", beat: "quote: the customer's question" });
  A(`<div style="width:4px;height:${L(700, 720)}px;background:rgba(255,244,223,.3)"></div>`, L(958, 520), R(2) + L(110, 400), T("the test asks"), { kind: "fade" });
  // row 3: the house is different
  U.chip("A DIFFERENT CALENDAR", L(160, 60), R(3) + L(170, 400), T("a different calendar"), { beat: "chips: different calendar / habit" });
  U.chip("A DIFFERENT PRINTING HABIT", L(160, 60), R(3) + L(260, 480), T("a different printing"), {});
  const cu = CA.customer({ ex: [[0, "neutral"], [T("no patience"), "squint"]] });
  U.node(cu, L(1100, 480), R(3) + L(330, 640), T("according to"), { kind: "pop", beat: "the customer: no patience for diagrams (squint)" });
  U.node(ndiv(`<div>${P.calendar(L(440, 380), "A DIAGRAM", lab)}</div>`), L(460, 60), R(3) + L(420, 620), T("for your diagrams"), { kind: "drop", rot: -8 });
  U.text("t1", "✕", L(600, 200), R(3) + L(520, 720), T("for your diagrams") + .4, { kind: "slam", style: "color:#FF7A6B" });
  // row 4: the map
  const map = `<svg width="${L(760, 620)}" height="${L(560, 460)}" viewBox="0 0 760 560"><rect x="4" y="4" width="752" height="552" rx="24" fill="#FFF4DF" stroke="#101C30" stroke-width="6"/>
    <path d="M60 140 L700 140 M60 300 L700 300 M60 450 L700 450 M200 40 L200 520 M420 40 L420 520 M600 40 L600 520" stroke="#C9C1B2" stroke-width="26" stroke-linecap="round"/>
    <text x="380" y="96" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="#101C30" letter-spacing="3">SOMEONE ELSE’S TOWN</text>
    <path class="miss" d="M90 380 L680 380" stroke="#FF7A6B" stroke-width="8" stroke-dasharray="20 16" fill="none"/></svg>`;
  U.node(ndiv(`<div>${map}</div>`), L(200, 80), R(4) + L(170, 400), T("your estimate is a map"), { kind: "drop", beat: "a map of someone else's town" });
  U.chip("YOU MAY STILL USE IT", L(1060, 80), R(4) + L(300, 900), T("you may still"), { style: "background:#67E8BB", beat: "chip: you may still use it" });
  U.text("t3", "your street: missing", L(1060, 160), R(4) + L(560, 970), T("your street is missing"), { kind: "pop", beat: "dashed red line: your street is missing", style: "color:#FF7A6B" });
  K.tick((t) => { const m = document.querySelector(`.miss`); if (m) m.style.opacity = t >= T("your street is missing") ? 1 : 0; });
  s.shots([sh(S, 0), sh(T("a pageyield estimate") - .2, 1), sh(T("the test asks") - .2, 2), sh(T("the house has") - .2, 3), sh(T("your estimate is a map") - .2, 4)]);
};
