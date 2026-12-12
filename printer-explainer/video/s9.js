// Scene 9 — Who it is cheaper for (Short 05 = lines 1-4). The sign + a "what you'll buy" slider: the more replacement sets you
// expect to buy, the bigger the second price on the sign gets. Refillable tanks as one option. A fair-comparison checklist.
SCENES[9] = function (K, s, CA, P) {
  const { T, Te, A, E, L, beat } = s, S = s.start, U = UI(K, s, P);
  const R = (i) => i * L(1300, 2200), sh = (t, i, dx = 0, dy = 0, z = 1) => [t, L(960, 540) + dx, R(i) + L(540, 960) + dy, z];
  const ndiv = (h) => { const d = document.createElement("div"); d.innerHTML = h; return d.firstElementChild; };
  // row 0: the question
  U.card(`<div style="font:800 ${L(60, 48)}px/1.2 Inter"><s style="text-decoration-thickness:6px;text-decoration-color:#FF7A6B">“Which printer wins?”</s></div>`, L(960, 480), L(260, 460), S, { center: true, kind: "drop", beat: "question card: “Which printer wins?” struck through" });
  U.text("t1", "“Wins for whom?”", L(960, 480), L(520, 700), T("it is wins"), { center: true, kind: "slam", style: L("", "font-size:76px"), beat: "the real question: “Wins for whom?”" });
  K.sfx(T("it is wins"), "stamp", -14);
  // row 1: the slider + the sign whose second price tracks the slider
  const SY = R(1);
  const few = T("someone who rarely"), many = T("someone who expects");
  const sl = ndiv(`<div style="position:relative;width:${L(760, 780)}px;height:150px">
    <div class="lbl" style="position:absolute;left:0;top:0">WHAT YOU’LL BUY (REPLACEMENT INK)</div>
    <div style="position:absolute;left:0;right:0;top:70px;height:14px;border-radius:7px;background:rgba(255,244,223,.3)"></div>
    <div class="kn" style="position:absolute;top:50px;width:54px;height:54px;border-radius:27px;background:#67E8BB;box-shadow:0 0 0 5px #101C30"></div>
    <div class="t4" style="position:absolute;left:0;top:112px">FEW</div><div class="t4" style="position:absolute;right:0;top:112px">MANY</div></div>`);
  const kn = sl.querySelector(".kn");
  K.tick((t) => { const p = .5 + (-.42) * K.io((t - few) / .6) * (t < many ? 1 : 0) + (t >= many ? .42 * K.io((t - many) / .9) - .42 * (1 - K.io((t - many) / .9)) * 0 : 0);
    kn.style.left = `calc(${(t < few ? .5 : t < many ? .5 - .42 * K.io((t - few) / .6) : .08 + .84 * K.io((t - many) / .9)) * 100}% - 27px)`; });
  U.node(sl, L(160, 60), SY + L(130, 380), few - .3, { kind: "fade", beat: "slider: what you'll buy, FEW to MANY", txt: "WHAT YOU’LL BUY · FEW ↔ MANY" });
  const sg = P.sign({ w: L(560, 400), big: [[0, "$49"]], second: [[0, .45], [few, .45], [many + .3, 1.45]] });
  U.node(sg, L(1180, 480), SY + L(150, 720), few - .3, { kind: "drop" });
  U.text("note", "the second price matters more the more you buy", L(1180, 60), SY + L(600, 1120), many + .6, { kind: "fade", style: L("", "font-size:26px") });
  beat(few, "knob slides to FEW: the sign's second price stays tiny");
  U.card(`<div style="font:700 ${L(36, 30)}px/1.3 Inter;white-space:normal;width:${L(660, 320)}px">few refills: the printer that costs <b>less today</b> may be better</div>`, L(160, 60), SY + L(330, 560), T("may be better off"), { kind: "left", beat: "card: few refills → lower price today may be better", style: L("", "") });
  beat(many, "knob slides to MANY: the second price on the sign grows");
  U.card(`<div style="font:700 ${L(36, 30)}px/1.3 Inter;white-space:normal;width:${L(660, 320)}px">many refills: <b>more upfront, less to refill</b> may be better</div>`, L(160, 60), SY + L(560, 860), T("costs more upfront"), { kind: "left", beat: "card: many refills → more upfront, less to refill may be better" });
  // row 2: refillable tanks (one option, not a guarantee)
  const TY = R(2);
  U.node(ndiv(`<div>${P.tank(L(420, 380))}</div>`), L(200, 60), TY + L(170, 420), T("refillable tanks"), { kind: "drop", beat: "refill-tank diagram: one option", txt: "REFILLABLE TANKS · ONE OPTION" });
  U.chip("ONE OPTION", L(200, 470), TY + L(110, 420), T("refillable tanks") + .2, { style: "background:#67E8BB" });
  U.text("t4", "a different way to buy supplies", L(720, 470), TY + L(240, 500), T("a different way"), { kind: "fade", style: L("", "white-space:normal;width:420px;font-size:30px"), beat: "note: a different way to buy supplies" });
  U.stamp("NOT A GUARANTEE OF SAVINGS", L(720, 60), TY + L(380, 820), T("not a guarantee"), { rot: -4, style: L("font-size:56px", "font-size:40px") });
  U.node(CA.printer({ w: L(300, 220) }), L(1380, 640), TY + L(560, 960), T("already named"), { kind: "pop", beat: "a printer wearing a name tag" });
  U.text("chip", "HELLO, MY NAME IS GARY", L(1340, 560), TY + L(500, 920), T("already named") + .2, { kind: "slam", style: L("", "font-size:18px") });
  // row 3: a fair comparison
  const CY = R(3);
  U.text("lbl", "A FAIR COMPARISON", L(160, 60), CY + L(110, 400), T("to make a fair"), { kind: "fade", beat: "checklist: a fair comparison" });
  [["1", "choose a stretch of time", "choose a stretch"], ["2", "estimate what each printer needs in it", "estimate what each"], ["3", "count any ink that comes in the box", "including any ink"], ["4", "same printing habits for both", "use the same"], ["5", "then compare", "then compare"]]
    .forEach(([n, txt, ph], i) => { U.text("t3", `<span style="color:#67E8BB">${n}</span>  ${txt}`, L(160, 60), CY + L(180 + i * 104, 460 + i * 110), T(ph), { kind: "left", style: L("", "font-size:36px;white-space:normal;width:820px"), beat: `checklist item ${n}` }); K.sfx(T(ph), "tick", -17); });
  U.chip("NOT GLAMOROUS", L(1260, 60), CY + L(300, 1020), T("it is not a glamorous"), { beat: "chip: not glamorous" });
  U.stamp("ACCURATE", L(1260, 500), CY + L(420, 960), T("being accurate"), { rot: -6 });
  s.shots([sh(S, 0), sh(few - .4, 1), sh(T("some inkjets use") - .2, 2), sh(T("to make a fair") - .2, 3)]);
};
