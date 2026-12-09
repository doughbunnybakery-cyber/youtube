// Scene 3 — Customer 2, Wednesday: an empty room, a new group of four. $130 order = $100 card + $30. Cash for the meal
// is $80 (card sale) + $30 (tonight) = $110. $55 extra to serve -> $55 left after additional costs: NOT net profit.
SCENES[3] = function (K, C) {
  const s = C.scene(3, SX(3), 0), { T, A, arrow, loop } = s, S = s.start, U = UI(K, s);
  U.day(960, 110, "WEDNESDAY", T("its wednesday"));
  A(`<div class="chip">CUSTOMER 2</div>`, 960, 200, S, { center: true, kind: "fade" });
  const tabs = [[200, 330], [620, 330], [1040, 330], [1460, 330], [410, 680], [830, 680], [1250, 680]];
  tabs.forEach(([x, y], i) => A(ART.table(250, [null, null, null, null]), x, y, T("the dining room") + i * .06, { kind: "pop" }));
  K.sfx(T("the dining room"), "pop", -18);
  A(`<div class="hand" style="font-size:60px;color:rgba(247,232,198,.8)">mostly empty</div>`, 1600, 700, T("mostly empty"), { kind: "fade" });
  const seats = ["#45C486", "#FFC24B", "#5B7DB8", "#E0473F"];
  A(ART.table(250, seats, { label: "NEW" }), 830, 680, T("a woman walks in"), { kind: "pop" });
  K.sfx(T("a woman walks in"), "pop", -15);
  A(`<div class="who" style="background:#45C486">FIRST VISIT</div>`, 955, 970, T("she hasnt eaten"), { center: true, kind: "slam" });
  K.sfx(T("she hasnt eaten"), "stamp", -15);
  A(ART.card(220), 1120, 600, T("one of those friends"), { kind: "drop", rot: 10 });
  A(`<div class="hand amber" style="font-size:54px">“let’s all go!”</div>`, 1360, 600, T("used it as an excuse"), { kind: "left" });
  // ---- the check ----
  const BY = 1300;
  U.ledger(160, BY, 820, 720, "TONIGHT’S CHECK", T("they order a hundred"), { hyp: true });
  K.sfx(T("they order a hundred"), "print", -15);
  U.row(220, BY + 170, 700, "food ordered", "$130", T("a hundred and thirty dollars worth"));
  U.row(220, BY + 290, 700, "gift card", "−$100", T("they use the full"), { style: "color:#E0473F" });
  U.row(220, BY + 410, 700, "paid tonight", "$30", T("pay thirty dollars more"));
  A(`<div class="hand amber" style="font-size:72px">cash for this meal?</div>`, 1080, BY + 40, T("how much cash"), { kind: "pop" });
  K.sfx(T("how much cash"), "pop", -16);
  A(`<div class="xline" style="font-size:110px"><s>$130</s></div>`, 1120, BY + 170, T("not a hundred and thirty"), { kind: "slam" });
  K.sfx(T("not a hundred and thirty"), "buzz", -17);
  U.row(1080, BY + 330, 680, "when the card sold", "$80", T("you collected eighty"), { light: true });
  U.row(1080, BY + 450, 680, "tonight", "+ $30", T("and thirty tonight"), { light: true });
  A(`<div style="font:900 150px/1 Fraunces,serif;color:#45C486">= $110</div>`, 1180, BY + 590, T("thats a hundred and ten"), { kind: "slam" });
  K.sfx(T("thats a hundred and ten"), "stamp", -13); K.hit(T("thats a hundred and ten") + .05, 10);
  // ---- extra cost to serve ----
  const CY = 2500;
  U.ledger(160, CY, 820, 780, "THAT TABLE · EXTRA COSTS", T("now lets say"), {});
  K.sfx(T("now lets say"), "print", -15);
  U.row(220, CY + 90, 700, "collected", "$110", T("now lets say") + .2);
  ["the food", "supplies", "any extra labor"].forEach((p, i) => A(`<div style="font:700 34px 'JetBrains Mono',monospace;color:#5E687A;white-space:nowrap">− ${p.replace("any ", "")}</div>`, 240, CY + 220 + i * 54, T(p), { kind: "left" }));
  U.row(220, CY + 380, 700, "extra cost to serve", "−$55", T("fiftyfive dollars extra"), { style: "color:#E0473F" });
  U.row(220, CY + 500, 700, "left after those costs", "$55", T("you have fiftyfive"));
  A(`<div class="stamp" style="font-size:80px;transform:rotate(-6deg)">NOT NET PROFIT</div>`, 1060, CY + 170, T("thats not fiftyfive"), { kind: "slam" });
  K.sfx(T("thats not fiftyfive"), "stamp", -12); K.hit(T("thats not fiftyfive") + .05, 12);
  ["rent", "insurance", "other bills"].forEach((p, i) => { A(`<div class="paper" style="padding:16px 30px;font:900 52px Fraunces,serif">${p} 🧾</div>`, 1140 + i * 40, CY + 360 + i * 120, T(p), { kind: "drop", rot: (i - 1) * 4 }); K.sfx(T(p), "print", -18); });
  A(`<div class="hand" style="font-size:50px">still to pay to keep the doors open</div>`, 1120, CY + 730, T("you pay to keep"), { kind: "fade" });
  // ---- compared with no offer ----
  const DY = 3700;
  A(`<div class="label" style="color:#F7E8C6">WITHOUT THE OFFER</div>`, 480, DY, T("compare it with"), { center: true, kind: "fade" });
  A(ART.table(300, [null, null, null, null], { label: "EMPTY" }), 330, DY + 70, T("the table would have"), { kind: "pop" });
  A(`<div class="label" style="color:#F7E8C6">WITH THE OFFER · THIS EXAMPLE</div>`, 1400, DY, T("instead you collected"), { center: true, kind: "fade" });
  A(ART.table(300, seats), 1000, DY + 70, T("instead you collected"), { kind: "pop" });
  U.ans(1340, DY + 110, "$110 collected", T("you collected a hundred and ten"), "#45C486", 72);
  U.ans(1340, DY + 220, "$55 extra to serve", T("spent fiftyfive extra"), "#FF6A5C", 72);
  K.sfx(T("the table would have"), "pop", -16);
  A(`<div class="who" style="background:#FFC24B">THE WEDNESDAY VERSION</div>`, 960, DY + 520, T("thats the wednesday"), { center: true, kind: "slam" });
  K.sfx(T("thats the wednesday"), "stamp", -14);
  U.shots([[S, 960, 560, 1.0], [T("they order a hundred") - .2, 960, BY + 420, 1.0], [T("now lets say") - .3, 960, CY + 420, 1.0],
           [T("compare it with") - .2, 960, DY + 300, 1.0]], s.end);
  K.beats([S, T("they order a hundred"), T("now lets say"), T("compare it with")]);
  [T("they order a hundred"), T("now lets say"), T("compare it with")].forEach((t) => K.sfx(t - .7, "whoosh", -20));
};
