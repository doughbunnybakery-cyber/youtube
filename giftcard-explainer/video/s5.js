// Scene 5 — Customer 3 hasn't shown up: 100 cards x $80 = +$8,000 in the account, $10,000 of spending power out
// there. The freezer breaks; the cash is usable, but no card is cancelled. A Friday of card tables brings little new
// cash: the cash came first, the work came later.
SCENES[5] = function (K, C) {
  const s = C.scene(5, SX(5), 0), { T, A, arrow } = s, S = s.start, U = UI(K, s);
  A(`<div class="chip">CUSTOMER 3</div>`, 960, 160, S, { center: true, kind: "fade" });
  A(`<div style="width:360px;height:560px;border:10px solid #F7E8C6;border-bottom:none;border-radius:16px 16px 0 0;display:flex;align-items:center;justify-content:center"><div class="huge" style="font-size:200px;color:rgba(247,232,198,.5)">?</div></div>`, 960, 250, S + .2, { center: true, kind: "pop" });
  A(`<div class="hand" style="font-size:60px">hasn’t shown up at all</div>`, 960, 860, T("hasnt shown up"), { center: true, kind: "fade" });
  K.sfx(S + .2, "pop", -17);
  // ---- the bank account ----
  const BY = 1250;
  A(ART.bank(860, `<div style="margin-top:26px;font:700 36px 'JetBrains Mono',monospace;color:rgba(247,232,198,.7)">the morning after the sale</div>
     <div class="bal" style="font:900 150px/1.1 Fraunces,serif;color:#45C486;margin-top:20px">+$0</div>`), 120, BY, T("picture opening"), { kind: "drop" });
  K.sfx(T("picture opening"), "pop", -16);
  A(`<div class="big" style="font-size:96px">100 cards × $80</div>`, 1080, BY + 40, T("you sold a hundred cards"), { kind: "pop" });
  K.sfx(T("you sold a hundred cards"), "print", -15);
  const t8 = T("eight thousand dollars more");
  K.tick((t) => { const b = s.root.querySelector(".bal"); if (b) b.textContent = "+$" + Math.round(8000 * K.out(K.clamp((t - t8) / 1))).toLocaleString("en-US"); });
  K.sfx(t8, "coin", -14); K.sfx(t8 + .3, "ding", -16); K.hit(t8 + .05, 10);
  A(`<div class="paper" style="width:760px;padding:30px 40px;box-sizing:border-box"><div class="label">STILL OUT THERE</div><div style="font:900 110px/1 Fraunces,serif;color:#E0473F;margin-top:10px">$10,000</div><div style="font:700 32px 'JetBrains Mono',monospace;color:#5E687A;margin-top:10px">of spending power at your restaurant</div></div>`,
    1060, BY + 220, T("ten thousand dollars"), { kind: "drop", rot: 2 });
  K.sfx(T("ten thousand dollars"), "print", -15);
  // ---- the freezer ----
  const FY = 2350;
  A(ART.freezer(300, true), 200, FY, T("the freezer breaks"), { kind: "slam", rot: -4 });
  K.sfx(T("the freezer breaks"), "boom", -14); K.hit(T("the freezer breaks") + .05, 16);
  A(`<div class="label" style="color:#F7E8C6">CASH IN THE ACCOUNT</div>`, 700, FY + 40, T("the repair will take"), { kind: "fade" });
  A(`<div style="width:1000px;height:100px;border-radius:14px;background:#45C486"></div>`, 700, FY + 90, T("the repair will take"), { kind: "left" });
  A(`<div style="width:560px;height:100px;border-radius:0 14px 14px 0;background:repeating-linear-gradient(45deg,#FF6A5C 0 18px,#C9473E 18px 36px)"></div>`, 1140, FY + 90, T("a big chunk"), { kind: "slam" });
  A(`<div class="hand red" style="font-size:56px">repair: a big chunk</div>`, 1180, FY + 210, T("a big chunk"), { kind: "fade" });
  K.sfx(T("a big chunk"), "stamp", -14);
  U.q(700, FY + 330, "✓", "yes", "Can you use it? (in this hypothetical)", T("can you use it"), { fs: 46 });
  A(`<div class="paper" style="width:640px;padding:24px 34px;box-sizing:border-box"><div class="label">GIFT CARDS STILL OWED</div><div style="font:900 90px/1 Fraunces,serif">100 → 100</div><div class="hand red" style="font-size:48px">not a single one cancelled</div></div>`,
    700, FY + 470, T("doesnt cancel a single"), { kind: "drop", rot: -2 });
  K.sfx(T("doesnt cancel a single"), "buzz", -16);
  A(`<div class="hand" style="font-size:54px">…you still serve the meals</div>`, 1380, FY + 600, T("you still have to serve"), { kind: "left" });
  // ---- Friday ----
  const RY = 3550;
  U.day(960, RY, "FRIDAY", T("imagine a friday"));
  [[200, RY + 120], [620, RY + 120], [1040, RY + 120], [1460, RY + 120]].forEach(([x, y], i) => {
    A(ART.table(240, ["#45C486", "#FFC24B", "#5B7DB8", "#E0473F"]), x, y, T("several groups") + i * .1, { kind: "pop" });
    A(ART.card(120), x + 150, y - 10, T("show up with cards") + i * .1, { kind: "drop", rot: 8 }); });
  K.sfx(T("several groups"), "pop", -16); K.sfx(T("show up with cards"), "swish", -17);
  [["the kitchen is busy", "KITCHEN: BUSY 🔥"], ["food is going out", "FOOD: GOING OUT"], ["the staff still", "STAFF: PAID"]].forEach(([p, l], i) => {
    A(`<div class="chip">${l}</div>`, 220 + i * 560, RY + 460, T(p), { kind: "pop" }); K.sfx(T(p), "tick", -16); });
  A(`<div class="paper" style="padding:26px 40px"><div class="label">NEW CASH TONIGHT</div><div style="font:900 90px/1 Fraunces,serif;color:#E0473F">very little</div></div>`, 700, RY + 600, T("very little new cash"), { kind: "slam" });
  K.sfx(T("very little new cash"), "stamp", -14);
  A(`<div class="hand amber" style="font-size:54px">…collected weeks ago</div>`, 1200, RY + 660, T("weeks ago"), { kind: "left" });
  // ---- the timeline ----
  const LY = 4900;
  A(`<div class="paper" style="padding:16px 30px;font:900 46px Fraunces,serif;color:#E0473F">NOT “it failed”</div>`, 960, LY - 170, T("that doesnt mean"), { center: true, kind: "pop" });
  A(`<div style="width:1500px;height:8px;background:#F7E8C6;border-radius:4px"></div>`, 210, LY + 120, T("it means the cash"), { kind: "left" });
  A(`<div style="text-align:center"><div style="font:900 72px Fraunces,serif;color:#45C486">$ cash in</div><div class="label" style="color:#F7E8C6">DAY ONE</div></div>`, 360, LY + 160, T("came in on one day"), { center: true, kind: "pop" });
  A(`<div style="text-align:center"><div style="font:900 72px Fraunces,serif;color:#FFC24B">🍽 the work</div><div class="label" style="color:#F7E8C6">ANOTHER DAY</div></div>`, 1560, LY + 160, T("some of the work"), { center: true, kind: "pop" });
  arrow(500, LY + 60, 1400, LY + 60, T("some of the work"), { color: "#FFC24B" });
  K.sfx(T("came in on one day"), "coin", -16); K.sfx(T("some of the work"), "pop", -16);
  A(`<div class="hand" style="font-size:64px">a packed room won’t rewind the clock ⏪✗</div>`, 960, LY + 400, T("a packed dining room"), { center: true, kind: "fade" });
  K.sfx(T("wont rewind"), "buzz", -18);
  U.shots([[S, 960, 520, 1.0], [T("picture opening") - .2, 960, BY + 300, 1.0], [T("and then the freezer") - .2, 960, FY + 330, 1.0],
           [T("imagine a friday") - .2, 960, RY + 360, 1.0], [T("that doesnt mean") - .2, 960, LY + 160, 1.0]], s.end);
  K.beats([S, T("picture opening"), T("and then the freezer"), T("imagine a friday"), T("that doesnt mean")]);
  [T("picture opening"), T("imagine a friday"), T("that doesnt mean")].forEach((t) => K.sfx(t - .7, "whoosh", -20));
};
