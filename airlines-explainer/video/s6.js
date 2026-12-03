// Scene 6 — The miles don't have one fixed value.
// Two made-up redemptions side by side, every card and the header marked HYPOTHETICAL — NOT DELTA PRICING.
// Figures exactly as scripted: $300 cash, $20 taxes & fees, $280 saved, 20,000 mi = 1.4¢/mi, 40,000 mi = 0.7¢/mi.
SCENES[6] = function (K, C) {
  const s = C.scene(6, 0, 4000), { T, Te, A, E, arrow, loop, cam } = s;
  const S = s.start;

  // ---- intro: value depends on what you can book ----
  A(`<div class="big" style="font-size:110px">What is a mile worth?</div>`, 960, -330, S, { center: true, kind: "pop", until: T("say a flight") });
  A(`<div class="hand" style="font-size:72px">your experience ≠ the airline's accounting</div>`, 960, -170, T("your experience"), { center: true, until: T("say a flight") });
  A(`<div class="hand amber" style="font-size:72px">depends on what you can actually book</div>`, 960, -70, T("depends on"), { center: true, until: T("say a flight") });
  K.sfx(S, "pop", -15); K.sfx(T("your experience"), "pop", -19); K.sfx(T("depends on"), "pop", -18);

  // ---- the two hypothetical redemptions ----
  A(`<div class="hyp" style="font-size:40px;padding:14px 30px">HYPOTHETICAL — NOT DELTA PRICING</div>`, 960, 60, T("made-up example") - .1, { center: true, kind: "slam", rot: -1, until: T("numbers are hypothetical") + .3 });
  K.sfx(T("made-up example") - .1, "stamp", -13); K.hit(T("made-up example"), 8);
  function card(x, title, at) {
    A(`<div class="paper" style="width:780px;height:830px;box-sizing:border-box;padding:30px 44px">
        <div class="label">${title}</div>
        <div class="hyp" style="font-size:30px;padding:8px 16px;margin-top:12px;text-align:center">HYPOTHETICAL — NOT DELTA PRICING</div></div>`, x, 170, at, { kind: "drop", rot: 0 });
    K.sfx(at + .1, "print", -16);
  }
  function row(x, y, k, v, at, o = {}) {
    A(`<div class="row" style="width:692px"><span class="k">${k}</span><span class="v" style="${o.style || ""}">${v}</span></div>`, x + 44, y, at, { kind: "left", until: o.until });
    K.sfx(at, o.sfx || "tick", o.db || -17);
  }
  const XA = 120, XB = 1020, Y0 = 300;
  card(XA, "EXAMPLE A", T("say a flight") - .2);
  row(XA, Y0, "Cash fare", "$300", T("three hundred"), { sfx: "coin" });
  row(XA, Y0 + 100, "Award price", "20,000 mi", T("twenty thousand miles"));
  row(XA, Y0 + 200, "Award taxes &amp; fees", "$20", T("twenty dollars"));
  row(XA, Y0 + 300, "Saved vs. paying cash", "$280", T("two hundred eighty"), { sfx: "coin", style: "color:#1F8A57" });
  A(`<div class="mlab" style="color:#7B7F88">$300 − $20 = $280</div>`, XA + 44, Y0 + 400, T("two hundred eighty") + .5, { kind: "fade" });
  A(`<div class="mlab" style="color:#7B7F88">$280 ÷ 20,000 miles =</div>`, XA + 44, Y0 + 470, T("divide that"), { kind: "fade" });
  A(`<div class="huge" style="font-size:140px;color:#1F8A57;letter-spacing:-3px">1.4¢ <span style="font-size:60px">per mile</span></div>`, XA + 44, Y0 + 520, T("one point four"), { kind: "pop" });
  K.sfx(T("divide that"), "tick", -17); K.sfx(T("one point four"), "ding", -14);

  card(XB, "EXAMPLE B · SAME FLIGHT", T("now change") - .2);
  row(XB, Y0, "Cash fare", "$300", T("now change") + .2, { style: "color:#7B7F88" });
  row(XB, Y0 + 100, "Award price", "40,000 mi", T("forty thousand"), { sfx: "stamp", db: -15, style: "color:#C8372C" });
  row(XB, Y0 + 200, "Award taxes &amp; fees", "$20", T("fees are unchanged"), { style: "color:#7B7F88" });
  row(XB, Y0 + 300, "Saved vs. paying cash", "$280", T("still saving"), { sfx: "coin", style: "color:#1F8A57" });
  A(`<div class="mlab" style="color:#7B7F88">twice the miles for the same $280</div>`, XB + 44, Y0 + 400, T("twice as many"), { kind: "fade" });
  A(`<div class="mlab" style="color:#7B7F88">$280 ÷ 40,000 miles =</div>`, XB + 44, Y0 + 470, T("twice as many") + .9, { kind: "fade" });
  A(`<div class="huge" style="font-size:140px;color:#C8372C;letter-spacing:-3px">0.7¢ <span style="font-size:60px">per mile</span></div>`, XB + 44, Y0 + 520, T("zero point seven"), { kind: "pop" });
  K.sfx(T("twice as many"), "tick", -17); K.sfx(T("zero point seven"), "buzz", -16);

  // same flight, same cash price, half the value
  loop(XA + 20, Y0 - 10, 740, 110, "#FFC24B", T("same flight same cash") - .1);
  loop(XB + 20, Y0 - 10, 740, 110, "#FFC24B", T("same cash price"));
  A(`<div class="big" style="font-size:76px">Same flight. Same cash price. <span class="red">Half the value per mile.</span></div>`, 960, 1030, T("half the value"), { center: true, kind: "pop" });
  K.sfx(T("same flight same cash"), "pop", -18); K.sfx(T("same cash price"), "pop", -18); K.sfx(T("half the value"), "stamp", -13); K.hit(T("half the value") + .05, 8);

  // ---- what these numbers are not ----
  A(`<div class="stamp" style="font-size:70px;border-width:9px;padding:10px 26px 16px;background:rgba(31,43,64,.85)">HYPOTHETICAL — NOT DELTA PRICING</div>`, 960, 20, T("numbers are hypothetical") + .4, { center: true, kind: "slam", rot: -3 });
  K.sfx(T("numbers are hypothetical") + .4, "stamp", -11); K.hit(T("numbers are hypothetical") + .45, 12);
  A(`<div class="hand red" style="font-size:64px">✗ not Delta award prices</div>`, 520, 1160, T("aren't delta award"), { center: true });
  A(`<div class="hand red" style="font-size:64px">✗ not what Amex pays Delta per mile</div>`, 1400, 1160, T("don't tell us what"), { center: true });
  K.sfx(T("aren't delta award"), "buzz", -18); K.sfx(T("don't tell us what"), "buzz", -18);

  // ---- two different values: one on your screen, one behind closed doors ----
  const VY = 1480;
  A(`<div class="paper" style="width:740px;height:330px;box-sizing:border-box;padding:34px 40px">
      <div class="label">ON YOUR BOOKING SCREEN</div><div class="big" style="color:#23262D;font-size:76px;margin-top:20px;white-space:normal;line-height:1.05">value you get when you redeem</div></div>`,
    140, VY, T("value you get when"), { kind: "drop", rot: -1 });
  A(`<div style="position:relative;width:740px;height:330px"><div class="redact"></div><div style="position:absolute;inset:0;padding:34px 40px">
      <div class="label" style="color:#F7E8C6">BETWEEN THE COMPANIES</div><div class="big" style="font-size:76px;margin-top:20px;white-space:normal;line-height:1.05">what they negotiate</div></div></div>`,
    1040, VY, T("what the companies negotiate"), { kind: "drop", rot: 1 });
  K.sfx(T("value you get when"), "stamp", -16); K.sfx(T("what the companies negotiate"), "stamp", -16);
  A(`<div class="hand green" style="font-size:64px">✓ you can see this</div>`, 510, VY + 380, T("booking screen"), { center: true });
  A(`<div class="hand" style="font-size:64px">✗ you can't</div>`, 1410, VY + 380, T("not the other"), { center: true });
  K.sfx(T("booking screen"), "pop", -18); K.sfx(T("not the other"), "pop", -18);

  // ---- is $300 even the right comparison? ----
  const FY = 2250;
  A(`<div class="big" style="font-size:88px;text-align:center;line-height:1.08">1.4¢ only means something if<br><span class="amber">$300</span> was your real alternative</div>`, 960, FY - 60, T("even that one point four"), { center: true, kind: "pop" });
  K.sfx(T("even that one point four"), "pop", -15);
  A(`<div class="paper" style="width:700px;box-sizing:border-box;padding:28px 36px;font:900 58px/1.1 'Fraunces',serif">a cheaper flight on another airline?</div>`,
    180, FY + 200, T("cheaper flight"), { kind: "drop", rot: -2 });
  A(`<div class="paper" style="width:700px;box-sizing:border-box;padding:28px 36px;font:900 58px/1.1 'Fraunces',serif">wouldn't have taken the trip at all?</div>`,
    1040, FY + 200, T("wouldn't have taken"), { kind: "drop", rot: 2 });
  K.sfx(T("cheaper flight"), "stamp", -16); K.sfx(T("wouldn't have taken"), "stamp", -16);
  A(`<div class="hand amber" style="font-size:70px">then the reward can look better than it really is</div>`, 960, FY + 450, T("the number can make"), { center: true });
  K.sfx(T("the number can make"), "pop", -18);

  // ---- the consumer side ----
  const GY = 3020;
  A(`<div class="paper" style="padding:26px 40px;font:900 64px/1 'Fraunces',serif">groceries</div>`, 230, GY, T("earn miles on"), { kind: "pop" });
  arrow(620, GY + 50, 780, GY + 50, T("earn miles on") + .4, { width: 8 });
  A(`<div class="paper" style="padding:26px 40px;font:900 64px/1 'Fraunces',serif;background:#45C486;color:#0F2E1F">+ miles</div>`, 820, GY, T("earn miles on") + .7, { kind: "pop" });
  arrow(1150, GY + 50, 1310, GY + 50, T("their value") - .2, { width: 8 });
  A(`<div class="big amber" style="font-size:90px">value = ?</div>`, 1350, GY - 4, T("their value"), { kind: "pop" });
  A(`<div class="hand" style="font-size:66px">clear only when you try to use them</div>`, 960, GY + 190, T("until you try"), { center: true });
  K.sfx(T("earn miles on"), "pop", -17); K.sfx(T("earn miles on") + .7, "sparkle", -19); K.sfx(T("their value"), "pop", -17);

  cam([[S - .3, 960, -170, 1.0], [T("made-up example") - .6, 960, -100, 1.0],
       [T("say a flight") - .2, 960, 560, .93], [T("three hundred") + .2, 520, 560, 1.12], [T("one point four") + .8, 520, 590, 1.12],
       [T("now change") - .2, 1420, 590, 1.12], [T("zero point seven") + .9, 1420, 590, 1.12],
       [T("same flight same cash") - .3, 960, 640, .88], [T("numbers are hypothetical") + .1, 960, 560, .86], [T("aren't delta award") - .3, 960, 610, .82],
       [T("that's the point") - .2, 960, 620, .82], [T("value you get when") - .4, 960, 1660, 1.0], [T("not the other") + .5, 960, 1680, 1.0],
       [T("even that one point four") - .4, 960, 2480, 1.0], [T("the number can make") + 1.2, 960, 2500, 1.02],
       [T("that's the consumer") - .3, 960, 3100, 1.05], [s.end + .1, 960, 3100, 1.08]]);
  K.beats([S, T("made-up example"), T("now change"), T("same flight same cash"), T("those numbers"), T("there's the value"), T("and even that"), T("that's the consumer")]);
  [T("say a flight") - .4, T("now change") - .4, T("same flight same cash") - .4, T("value you get when") - .5, T("even that one point four") - .5, T("that's the consumer") - .4]
    .forEach((t) => K.sfx(t, "whoosh", -20));
};
