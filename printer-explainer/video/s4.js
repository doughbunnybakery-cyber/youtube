// Scene 4 — The whiteboard. "$42 PROFIT" -> the boss writes "REVENUE". Generic cost boxes with no amounts.
SCENES[4] = function (K, s, CA, P) {
  const { T, Te, A, E, beat } = s, S = s.start, U = UI(K, s, P), BY = 1300;
  U.set(120, 90, 1680, 820);
  E(`<div style="width:900px;height:470px;background:#FBF8F1;border:8px solid #C9C1B2;border-radius:16px;box-shadow:0 16px 30px rgba(0,0,0,.35)"></div>`, 520, 150);
  const hand = (txt, col, fs = 110) => `<div style="font:800 ${fs}px/1 Inter;color:${col};letter-spacing:-2px;font-style:italic">${txt}</div>`;
  A(hand("$42", "#E58A1F"), 600, 250, T("you write"), { kind: "left" }); K.sfx(T("you write"), "tick", -16);
  const prof = A(hand("PROFIT", "#101C30"), 880, 250, T("dollars profit"), { kind: "left" });
  beat(T("you write"), "YOU writes “$42 PROFIT” on the whiteboard", "$42 PROFIT");
  const ul = E(`<svg width="560" height="80" style="overflow:visible"><path d="M0 20 Q280 6 540 18" stroke="#101C30" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M10 50 Q280 36 550 46" stroke="#101C30" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`, 600, 370);
  const [u1, u2] = ul.querySelectorAll("path"); K.draw(u1, T("underline it twice"), .35); K.draw(u2, T("underline it twice") + .4, .35);
  K.sfx(T("underline it twice"), "swish", -20); beat(T("underline it twice"), "underlined twice");
  U.text("t4", "certainty, without evidence", 620, 650, T("underlining is how"), { kind: "fade", until: T("your boss with"), beat: "side note: certainty without evidence", style: "color:#FFF4DF" });
  const you = CA.you({ ex: [[0, "confident"], [T("crosses out"), "offended"], [T("you erase"), "calculating"], [T("first useful"), "quietly_pleased"]], pose: [[0, "write"], [T("underlining is how"), "side"], [T("you erase"), "write"], [T("this is the first"), "side"]] });
  U.node(you, 180, 430, T("you write") - .4, { kind: "pop" });
  const boss = CA.boss({ ex: [[0, "flat"], [T("writes revenue"), "neutral"], [T("you erase"), "raised"]], taps: [T("writes revenue") + .5] });
  U.node(boss, 1450, 430, T("your boss with"), { kind: "pop", beat: "the BOSS arrives, flat expression (library book fifteen years late)" });
  const x = E(`<svg width="420" height="120" style="overflow:visible"><path d="M0 60 L400 50" stroke="#E0473F" stroke-width="12" stroke-linecap="round"/></svg>`, 870, 250);
  K.draw(x.querySelector("path"), T("crosses out"), .3); K.sfx(T("crosses out"), "swish", -18);
  beat(T("crosses out"), "boss crosses out PROFIT; YOU offended");
  A(hand("REVENUE", "#7A63E0", 96), 860, 440, T("writes revenue"), { kind: "left" });
  beat(T("writes revenue"), "boss writes REVENUE: the board now reads $42 REVENUE", "$42 REVENUE");
  // row B: definitions and generic costs (no amounts)
  U.card(`<div class="lbl" style="color:#101C30">REVENUE</div><div class="t3" style="color:#101C30">the money a customer pays you</div>`, 160, BY + 110, T("revenue is the money"), { beat: "definition: revenue" });
  U.card(`<div class="lbl" style="color:#101C30">PROFIT</div><div class="t3" style="color:#101C30">what remains after you pay for the other things</div>`, 160, BY + 290, T("profit is what"), { beat: "definition: profit" });
  const costs = [["MAKING", "making the ink"], ["PACKING", "packing it"], ["SHIPPING", "shipping it"], ["SELLING", "selling it"], ["THE BUILDING", "the rest of"]];
  costs.forEach(([l, ph], i) => { A(P.box(300, 130, l, i === 4 ? "and its opinions" : "cost"), 160 + i * 330, BY + 500, T(ph), { kind: "drop" }); K.sfx(T(ph), "pop", -18); beat(T(ph), `cost box: ${l} (no amount)`, l); });
  U.text("note", "generic costs · amounts deliberately not shown", 160, BY + 660, T("making the ink") + .3, { kind: "fade" });
  // row C: where a $42 goes
  const CY = 2600;
  U.chip("INK CAN BE A GOOD BUSINESS", 160, CY + 110, T("ink can be"), { beat: "chip: ink can be a good business" });
  A(P.tag("$42 paid", 64, -4), 200, CY + 330, T("it does not follow"), { kind: "slam" });
  beat(T("it does not follow"), "a $42 payment splits: arrows to the cost boxes, and what remains goes to the pocket (?)");
  const tg = [["MAKING", 760, CY + 140], ["PACKING", 760, CY + 300], ["SHIPPING", 760, CY + 460], ["SELLING · BUILDING", 760, CY + 620]];
  tg.forEach(([l, x1, y1], i) => { A(P.box(330, 110, l), x1, y1, T("some of it is spent") + i * .25, { kind: "left" }); U.arrow(470, CY + 380, x1 - 10, y1 + 55, T("some of it is spent") + i * .25, { bend: .1, width: 6 }); });
  A(P.box(330, 160, "POCKET", "what remains: ?"), 1360, CY + 330, T("arrives in the"), { kind: "pop" });
  U.arrow(470, CY + 380, 1350, CY + 410, T("arrives in the"), { bend: -.08, dash: 1 });
  beat(T("some of it is spent"), "some of it is spent before it reaches the customer");
  // back to the board
  const er = A(`<svg width="200" height="110"><rect x="10" y="10" width="180" height="90" rx="14" fill="#C6B9FF" stroke="#101C30" stroke-width="5"/><rect x="10" y="70" width="180" height="30" fill="#101C30"/></svg>`, 880, 230, T("you erase"), { kind: "pop", until: T("this is the first") + .6 });
  K.tick((t) => { const p = K.clamp((t - T("you erase")) / .9); er.style.left = (880 + 340 * p) + "px"; prof.style.clipPath = t >= T("you erase") ? `inset(0 0 0 ${p * 100}%)` : "none"; x.style.clipPath = prof.style.clipPath; });
  K.sfx(T("you erase"), "swish", -18); beat(T("you erase"), "YOU erases the word PROFIT");
  U.chip("FIRST USEFUL MAINTENANCE THIS WEEK", 640, 700, T("this is the first"), { beat: "chip: first useful maintenance this week" });
  s.shots([[S, 960, 540, 1], [T("revenue is the money") - .2, 960, BY + 520, 1], [T("ink can be") - .2, 960, CY + 520, 1], [T("you erase") - .3, 960, 520, 1]]);
};
