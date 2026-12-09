// Scene 4 — Same table, Saturday night: same group/order/card/$30, but there's a waitlist. The comparison becomes
// $110 vs the $130 a turned-away party would have paid. The email says who can buy, not when they show up.
SCENES[4] = function (K, C) {
  const s = C.scene(4, SX(4), 0), { T, A, arrow } = s, S = s.start, U = UI(K, s);
  const seats = ["#45C486", "#FFC24B", "#5B7DB8", "#E0473F"];
  U.day(960, 110, "SATURDAY NIGHT", T("to saturday night"));
  [["same order", "SAME ORDER"], ["same gift card", "SAME CARD"], ["same thirty", "SAME +$30"]].forEach(([p, l], i) => {
    A(`<div class="chip">${l}</div>`, 520 + i * 440, 230, T(p), { center: true, kind: "pop" }); K.sfx(T(p), "pop", -17); });
  A(ART.table(300, seats, { label: "$110" }), 260, 360, S + .3, { kind: "pop" });
  [[700, 360], [1060, 360], [1420, 360], [880, 700], [1240, 700]].forEach(([x, y], i) => A(ART.table(230, ["#8E9AB0", "#C9B79A", "#8E9AB0", "#C9B79A"]), x, y, T("one difference") + i * .05, { kind: "pop" }));
  A(`<div class="paper" style="width:360px;padding:24px 30px;box-sizing:border-box;transform:rotate(3deg)"><div class="label">WAITLIST</div>
     <div style="font:700 44px/1.5 Caveat,cursive">party of 4 ·····<br>party of 2 ·····<br>party of 6 ·····</div></div>`, 120, 700, T("a waitlist"), { kind: "drop" });
  K.sfx(T("a waitlist"), "print", -15);
  // ---- the party you turn away ----
  const BY = 1300;
  A(ART.table(300, seats, { label: "THEM" }), 180, BY + 80, T("suppose seating"), { kind: "pop" });
  [0, 1, 2, 3].forEach((i) => A(ART.person(110, "#8E9AB0"), 1100 + i * 120, BY + 120, T("turning away another") + i * .08, { kind: "left" }));
  A(`<div class="who" style="background:#FF6A5C">TURNED AWAY</div>`, 1340, BY + 330, T("turning away another") + .3, { center: true, kind: "slam" });
  K.sfx(T("turning away another"), "buzz", -16);
  A(`<div class="hand amber" style="font-size:64px">would’ve paid full price: $130</div>`, 1100, BY + 420, T("paid the full"), { kind: "left" });
  K.sfx(T("paid the full"), "coin", -16);
  // ---- the comparison ----
  const CY = 2400;
  A(`<div style="text-align:center"><div class="big" style="font-size:110px">$110 <span style="font-size:70px;color:rgba(247,232,198,.6)">vs</span> empty table</div></div>`, 960, CY + 80, T("then your comparison"), { center: true, kind: "pop" });
  A(`<div style="width:1100px;height:10px;background:#FF6A5C;border-radius:5px;transform:rotate(-3deg)"></div>`, 960, CY + 140, T("its a hundred and ten"), { center: true, kind: "left" });
  A(`<div class="big" style="font-size:150px">$110 <span style="font-size:80px;color:rgba(247,232,198,.6)">vs</span> <span class="red">$130</span></div>`, 960, CY + 360, T("versus a hundred and thirty"), { center: true, kind: "slam" });
  K.sfx(T("its a hundred and ten"), "buzz", -18); K.sfx(T("versus a hundred and thirty"), "stamp", -13); K.hit(T("versus a hundred and thirty") + .05, 12);
  // ---- which table ----
  const DY = 3400;
  A(`<div style="display:flex;gap:30px;white-space:nowrap;font:700 34px 'JetBrains Mono',monospace;color:#F7E8C6"><s>offer</s> <s>order</s> → only the TABLE changed</div>`, 960, DY - 60, T("all you changed"), { center: true, kind: "fade" });
  A(ART.table(280, [null, null, null, null], { label: "WED" }), 330, DY + 40, T("one that wouldve"), { kind: "pop" });
  A(`<div class="hand" style="font-size:56px">would’ve sat empty</div>`, 470, DY + 360, T("one that wouldve"), { center: true, kind: "fade" });
  A(ART.table(280, ["#8E9AB0", "#C9B79A", "#8E9AB0", "#C9B79A"], { label: "SAT" }), 1310, DY + 40, T("or one you could"), { kind: "pop" });
  A(`<div class="hand amber" style="font-size:56px">could’ve sold at full price</div>`, 1450, DY + 360, T("or one you could"), { center: true, kind: "fade" });
  K.sfx(T("one that wouldve"), "pop", -16); K.sfx(T("or one you could"), "pop", -16);
  // ---- the email again ----
  const EY = 4300;
  A(ART.laptop(820, `<div style="padding:40px 46px;font:700 30px 'JetBrains Mono',monospace;color:#5E687A">SUBJECT: <b style="color:#23262D">$100 gift card — yours for $80</b></div>`), 120, EY, T("look at the email"), { kind: "drop" });
  K.sfx(T("look at the email"), "whoosh", -19);
  U.q(1040, EY + 120, "✓", "yes", "who can buy", T("it says who"));
  U.q(1040, EY + 280, "?", "cost", "when they show up", T("it doesnt tell"));
  K.sfx(T("it doesnt tell"), "pop", -15);
  U.shots([[S, 960, 560, 1.0], [T("suppose seating") - .2, 960, BY + 300, 1.0], [T("then your comparison") - .2, 960, CY + 220, 1.0],
           [T("you didnt change the offer") - .2, 960, DY + 200, 1.0], [T("look at the email") - .2, 960, EY + 280, 1.0]], s.end);
  K.beats([S, T("suppose seating"), T("then your comparison"), T("you didnt change the offer"), T("look at the email")]);
  [T("suppose seating"), T("then your comparison"), T("you didnt change the offer")].forEach((t) => K.sfx(t - .7, "whoosh", -20));
};
