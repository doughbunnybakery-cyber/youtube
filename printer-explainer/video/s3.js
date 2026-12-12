// Scene 3 — The second sale (Short 01 = lines 1-5). Printer leaves once; ink comes back on a conveyor. Neither is labelled profit.
SCENES[3] = function (K, s, CA, P) {
  const { T, Te, A, L, beat } = s, S = s.start, U = UI(K, s, P);
  const R = (i) => i * L(1300, 2200), sh = (t, i, dx = 0, dy = 0, z = 1) => [t, L(960, 540) + dx, R(i) + L(540, 960) + dy, z];
  const ndiv = (h) => { const d = document.createElement("div"); d.innerHTML = h; return d.firstElementChild; };
  // locations experiment (?loc=1, vertical only): a real-looking set behind each row, drawn first so it sits underneath
  if (window.LOC && window.VMODE) {
    A(LOCS.store({ shelfY: 623 }), 0, R(0), -10, { kind: "fade" });
    A(LOCS.office(), 0, R(1), -10, { kind: "fade" });
    A(LOCS.home({ deskY: 908, chairX: 262 }), 0, R(2), -10, { kind: "fade" });
  }
  // row 0: the problem
  U.text("t2", "The problem you did not know you had", L(960, 480), L(420, 600), T("here is the problem"), { center: true, until: T("a printer is something") - .1,
    style: L("", "white-space:normal;width:840px;text-align:center"), beat: "title card on navy" });
  A(P.warn(L(90, 90)), L(915, 495), L(290, 440), T("here is the problem"), { kind: "pop", until: T("a printer is something") - .1 });
  const pr = CA.printer({ w: L(360, 360) });
  U.node(pr, L(260, 70), L(250, 400), T("a printer is something"), { kind: "drop", beat: "diagram: the printer leaves once", txt: "PRINTER · BOUGHT ONCE" });
  U.chip("PRINTER", L(260, 470), L(520, 410), T("a printer is something") + .2);
  U.text("t3", "bought once  ×1", L(260, 470), L(590, 480), T("buys once"), { kind: "left" });
  U.arrow(L(640, 420), L(420, 650), L(860, 420), L(420, 760), T("buys once") + .1, { until: T("ink is something") - .2, color: "#FFF4DF" });
  for (let i = 0; i < 4; i++) {
    const c = ndiv(`<div>${P.cart42(L(130, 150), "")}</div>`);
    U.node(c, L(1060 + i * 190, 70 + i * 205), L(280, 720), T("ink is something") + i * .35, { kind: "fly", from: [L(-260, -240), 0], dur: .55 });
    K.sfx(T("ink is something") + i * .35, "tick", -19);
  }
  beat(T("ink is something"), "a conveyor of ink cartridges keeps arriving", "INK · MIGHT BE BOUGHT AGAIN");
  U.chip("INK", L(1060, 70), L(520, 930), T("ink is something") + .2);
  U.text("t3", "might be bought again  ×1 ×2 ×3 …", L(1060, 70), L(590, 1000), T("might buy again"), { kind: "left", style: L("", "font-size:38px") });
  U.text("t4", "machine: a lower price now", L(260, 470), L(680, 560), T("sell the machine for less"), { kind: "fade", beat: "notes: machine cheaper now / supplies later", style: L("", "font-size:30px") });
  U.text("t4", "supplies: later", L(1060, 70), L(680, 1080), T("sell the supplies later"), { kind: "fade", style: L("", "font-size:30px") });
  // row 1: razor and blades (nothing on screen is labelled profit)
  U.text("lbl", "THE RAZOR-AND-BLADES MODEL", L(960, 330), R(1) + L(180, 440), T("this is called"), { center: true, kind: "fade" });
  U.node(ndiv(P.razor(L(620, 520))), L(260, 70), R(1) + L(300, 560), T("this is called"), { kind: "pop", beat: "razor-and-blades diagram", txt: "THE RAZOR-AND-BLADES MODEL" });
  U.card(`<div class="lbl" style="color:#101C30">HANDLE</div><div style="font:800 44px Inter">= the printer</div>`, L(980, 60), R(1) + L(280, 860), T("the printer is the handle"), { kind: "left", beat: "label: handle = the printer" });
  U.card(`<div class="lbl" style="color:#101C30">BLADE</div><div style="font:800 44px Inter">= the ink</div>`, L(980, 470), R(1) + L(480, 860), T("the ink is the blade"), { kind: "left", beat: "label: blade = the ink" });
  A(`<div style="display:flex;align-items:center;gap:16px">${P.warn(56)}<span class="t4">please do not shave with either</span></div>`, L(260, 60), R(1) + L(720, 1070), T("please do not"), { kind: "fade" });
  beat(T("please do not"), "warning label under the diagram");
  // the sign, back in the corner: its second price is smaller than last time
  const sg = P.sign({ w: L(330, 250), big: [[0, "$49"]], second: [[0, .75]] });
  U.node(sg, L(1520, 640), R(1) + L(640, 380), T("this is called"), { kind: "fade" });
  U.text("note", "the second price, smaller than before", L(1440, 640), R(1) + L(900, 580), T("the ink is the blade"), { kind: "fade", style: L("white-space:normal;width:400px", "font-size:22px;white-space:normal;width:250px") });
  // row 2: the customer comes back
  const cu = CA.customer({ ex: [[0, "neutral"], [T("is foolish"), "squint"], [T("because the printer"), "neutral"]] });
  U.node(cu, L(300, 100), R(2) + L(400, 480), T("the customer now owns"), { kind: "pop", beat: "the customer with the $49 printer", txt: "$49" });
  const pr2 = CA.printer({ w: L(300, 240), lcd: [[0, "READY"], [T("needs something"), "INK LOW"]] });
  U.node(pr2, L(700, 470), R(2) + L(660, 760), T("the customer now owns"), { kind: "drop" });
  A(P.tag("$49", L(54, 44)), L(920, 640), R(2) + L(600, 700), T("fortyninedollar printer"), { kind: "slam" });
  U.chip("A FEW WEEKS LATER", L(1180, 100), L(R(2) + 200, R(2) + 400), T("a few weeks later"), { beat: "time card: a few weeks later", kind: "slam" });
  K.sfx(T("a few weeks later"), "whoosh", -20);
  U.node(ndiv(`<div>${P.cart42(L(170, 140), "$42")}</div>`), L(1250, 520), R(2) + L(430, 440), T("it costs fortytwo"), { kind: "drop", rot: -5, beat: "the replacement set: $42 (a new line on the customer's receipt)", txt: "$42" });
  K.sfx(T("it costs fortytwo") + .3, "hit", -13);
  U.chip("NOT FOOLISH", L(300, 100), R(2) + L(320, 1000), T("is foolish") + .2, { style: "background:#C6B9FF", beat: "chip: not foolish" });
  U.arrow(L(870, 650), R(2) + L(690, 780), L(1240, 520), R(2) + L(560, 600), T("needs something"), { bend: -.25, color: "#67E8BB" });
  U.text("t4", "it needs something to do", L(1000, 430), R(2) + L(800, 920), T("needs something"), { kind: "fade", beat: "printer LCD: INK LOW; arrow to the cartridge", style: L("", "font-size:30px;white-space:normal;width:400px") });
  // row 3: the made-up example (no reframing inside the calculation)
  U.chip("MADE-UP EXAMPLE", L(200, 100), R(3) + L(110, 400), T("in this madeup"), { beat: "chip: made-up example", style: "background:#FFBC6B" });
  const ph = P.phone(L(300, 250), [[T("buy three"), "42"], [T("three replacement"), "× 3"], [T("a hundred and twentysix"), "= 126", "color:#67E8BB"]]);
  U.node(ph, L(220, 100), R(3) + L(200, 480), T("in this madeup") + .2, { kind: "drop", beat: "cracked-phone calculator: 42 × 3 = 126", txt: "42 × 3 = 126" });
  U.text("t2", "<span style='color:#FFBC6B'>$126</span> on ink", L(640, 420), R(3) + L(240, 500), T("a hundred and twentysix"), { kind: "slam", style: L("", "font-size:60px") });
  K.sfx(T("a hundred and twentysix"), "coin", -15); beat(T("a hundred and twentysix"), "the total slams in: $126 on ink", "$126 on ink");
  U.text("t4", "before counting the printer", L(640, 420), R(3) + L(340, 580), T("before counting"), { kind: "fade", beat: "note: before counting the printer", style: L("", "font-size:28px") });
  const sg2 = P.sign({ w: L(560, 470), big: [[0, "$49"]], second: [[0, .75], [T("look at the sign") + .2, .55]] });
  U.node(sg2, L(1220, 400), R(3) + L(250, 700), T("look at the sign"), { kind: "drop", beat: "the sign again: the $42 line has shrunk further", txt: "$49 · replacement ink $42 (tiny)" });
  U.ring(L(1270, 440), R(3) + L(400, 830), L(460, 400), L(180, 150), T("which of those"), {});
  U.text("lbl", "LARGE TYPE", L(1390, 560), R(3) + L(200, 650), T("which of those"), { kind: "fade", style: "color:#67E8BB" });
  U.text("lbl", "small type ↑", L(1600, 690), R(3) + L(700, 1080), T("large type"), { kind: "fade", style: "color:#FFBC6B" });
  beat(T("which of those"), "rings: $49 in LARGE TYPE, $42 in small type");
  s.shots([sh(S, 0), sh(T("this is called") - .2, 1), sh(T("the customer now owns") - .2, 2), sh(T("in this madeup") + .1, 3)]);
};
