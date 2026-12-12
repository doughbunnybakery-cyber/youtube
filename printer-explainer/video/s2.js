// Scene 2 — The price cut. Shelf + sign ($119 -> $49, second line small); customer, cart, SALE MADE; the boss.
SCENES[2] = function (K, s, CA, P) {
  const { T, Te, A, beat } = s, S = s.start, U = UI(K, s, P), BY = 1300;
  U.set(120, 90, 1680, 820);
  A(P.shelf(700), 160, 560, S, { kind: "fade" });
  const pr = CA.printer({ w: 300 }); const prN = U.node(pr, 300, 374, T("your company has"), { kind: "drop", until: T("the printer is in a cart") + .2, beat: "the printer on the shelf", txt: "" });
  const sign = P.sign({ w: 560, big: [[0, "$119"], [T("fortynine dollars"), "$49"]], old: [[T("fortynine dollars"), "$119"]], second: [[0, 1]] });
  U.node(sign, 980, 180, T("a hundred and nineteen"), { kind: "drop", beat: "the sign: $119", txt: "$119" });
  K.sfx(T("a hundred and nineteen"), "hit", -16);
  const cu = CA.customer({ ex: [[0, "neutral"], [T("before the customer"), "pleased"]] });
  const walk = U.node(cu, 1500, 420, T("nobody wants it"), { kind: "fly", from: [-900, 0], dur: 1.6, until: T("this is not") + 1.2, beat: "a customer walks past without looking" });
  U.text("t4", "(not looking)", 1530, 360, T("nobody wants it") + 1, { kind: "fade", until: T("this is not") + 1.2 });
  A(`<svg width="160" height="120" style="overflow:visible"><path d="M0 0 L160 0 M0 0 L120 110 M0 0 L60 120 M20 0 Q40 40 0 60 M60 0 Q80 70 0 100 M110 0 Q110 70 0 110" fill="none" stroke="#FFF4DF" stroke-opacity=".7" stroke-width="3"/></svg>`, 300, 380, T("in a tragedy"), { kind: "fade", until: T("so you do") });
  beat(T("in a tragedy"), "a cobweb grows on the printer");
  const you = CA.you({ ex: [[0, "offended"], [T("so you do"), "calculating"], [T("fortynine dollars"), "confident"], [T("a genius"), "quietly_pleased"]] });
  U.node(you, 1530, 420, T("so you do"), { kind: "pop", until: T("the word genius") - .2, beat: "YOU (calculating)" });
  beat(T("fortynine dollars"), "price cut: $119 struck, $49 slams onto the sign; 'replacement ink $42' sits small in the corner", "$49 · replacement ink $42");
  K.sfx(T("fortynine dollars"), "stamp", -13); K.hit(T("fortynine dollars") + .05, 10);
  // the sale
  const cu2 = CA.customer({ ex: [[0, "pleased"]] });
  U.node(cu2, 520, 420, T("observe the result"), { kind: "fly", from: [-700, 0], dur: .9, until: T("the word genius") - .2, beat: "customer arrives with a cart" });
  const cart = document.createElement("div"); cart.innerHTML = P.cart(300);
  U.node(cart, 160, 640, T("observe the result"), { kind: "fly", from: [-700, 0], dur: .9, until: T("the word genius") - .2 });
  const pr2 = CA.printer({ w: 220 }); U.node(pr2, 210, 560, T("the printer is in a cart"), { kind: "drop", until: T("the word genius") - .2, beat: "the printer drops into the cart" });
  K.sfx(T("the printer is in a cart") + .3, "hit", -14);
  U.arrow(1300, 120, 1430, 330, T("second line"), { bend: .3, until: T("you have made"), color: "#FFBC6B" });
  U.text("t4", "line two: unread", 1180, 70, T("second line"), { kind: "fade", until: T("you have made"), style: "color:#FFBC6B" });
  U.sticky("SALE<br>MADE", 1120, 520, T("you have made a sale"));
  U.chip("GENIUS*", 1590, 330, T("a genius"), { beat: "GENIUS* chip; YOU quietly pleased" });
  // row B: the definition, the register
  U.card(`<div class="lbl" style="color:#101C30">genius, <i>n.</i> (in a business)</div><div class="t3" style="color:#101C30;margin-top:10px">someone whose mistake<br>has not yet arrived</div>`, 160, BY + 120, T("the word genius"), { beat: "definition card" });
  A(`<div class="card dark t3" style="padding:20px 40px">REGISTER</div>`, 1520, BY + 140, T("yours is already"), { kind: "drop" });
  const cu3 = CA.customer({ ex: [[0, "neutral"]] });
  U.node(cu3, 1150, BY + 330, T("yours is already"), { kind: "fly", from: [-500, 0], dur: 2.2, beat: "the customer walks toward the register holding the receipt (line 1: PRINTER $49.00)" });
  // row C: the boss
  const CY = 2600;
  U.set(120, CY + 90, 1680, 820);
  const boss = CA.boss({ ex: [[0, "raised"], [T("no they already"), "flat"]], taps: [T("no they already"), T("already have") + .1] });
  U.node(boss, 1240, CY + 420, T("your boss would like"), { kind: "pop", beat: "the BOSS (eyebrow raised, clipboard)" });
  U.card(`<div class="lbl" style="color:#101C30">PLAN FOR A</div><div style="font:800 46px Inter">SECOND SALE?</div>`, 900, CY + 190, T("make a second sale"), { kind: "pop", until: T("no they already") });
  const you2 = CA.you({ ex: [[0, "confident"], [T("no they already"), "offended"]], pose: [[0, "side"], [T("you point"), "point"], [T("no they already") + .3, "side"]] });
  U.node(you2, 320, CY + 420, T("your boss would like"), { kind: "pop" });
  const pr3 = CA.printer({ w: 240 }); U.node(pr3, 690, CY + 700, T("you point"), { kind: "pop", beat: "YOU points at the printer" });
  beat(T("no they already"), "boss taps the clipboard twice; YOU offended");
  s.shots([[S, 960, 540, 1], [T("so you do") - .2, 1000, 520, 1.02], [T("observe the result") - .3, 960, 540, 1], [T("the word genius") - .3, 960, BY + 540, 1],
    [T("your boss would like") - .3, 960, CY + 540, 1], [T("no they already") - .1, 900, CY + 560, 1.08]]);
};
