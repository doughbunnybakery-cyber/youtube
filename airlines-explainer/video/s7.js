// Scene 7 — What the $8.2 billion actually tells us. $8.2B / FY2025 / up approximately 11% with the source label,
// what it doesn't tell us, "Partnership compensation ≠ profit" (no pie, no slice of operating revenue),
// the store-receipt analogy, and flying + card making each other more valuable.
SCENES[7] = function (K, C) {
  const s = C.scene(7, 0, 8300), { T, Te, A, E, arrow, loop, cam } = s, S = s.start;
  // ---- the headline number, again ----
  A(`<div class="hand amber" style="font-size:66px">back to Delta's headline number</div>`, 960, -40, S, { center: true });
  K.sfx(S, "pop", -18);
  A(`<div class="chip" style="font-size:44px">FY2025</div>`, 960, 90, T("eight point two") - .3, { center: true, kind: "pop" });
  const big = A(`<div class="huge" style="font-size:280px">$0.0B</div>`, 960, 170, T("eight point two"), { center: true, kind: "pop" });
  K.count(big.firstElementChild, T("eight point two"), 1.1, 0, 8.2, (v) => `$${v.toFixed(1)}B`);
  A(`<div class="paper" style="padding:14px 26px;font:800 38px 'JetBrains Mono',monospace;color:#23262D;white-space:nowrap">compensation from American Express</div>`, 960, 480, T("compensation delta reported"), { center: true, kind: "fade" });
  A(`<div class="big green" style="font-size:76px">▲ up approximately 11%</div>`, 960, 590, T("rose about eleven"), { center: true, kind: "pop" });
  A(`<div class="hand" style="font-size:58px">Delta pointed to growth in spending on the co-branded cards</div>`, 960, 700, T("pointed to growth"), { center: true });
  A(`<div class="src">Source: Delta Air Lines FY2025 Form 10-K and full-year results</div>`, 960, 800, T("compensation delta reported") + .5, { center: true, kind: "fade" });
  A(`<div class="tag" style="background:#F7E8C6;color:#1F2B40;font-size:60px;padding:16px 34px 20px">clue: size</div>`, 640, 900, T("size and direction"), { center: true, kind: "pop" });
  A(`<div class="tag" style="background:#45C486;color:#0F2E1F;font-size:60px;padding:16px 34px 20px">clue: direction ▲</div>`, 1280, 900, T("and direction"), { center: true, kind: "pop" });
  K.sfx(T("eight point two") - .05, "pop", -13); K.sfx(T("eight point two") + 1.1, "ding", -14); K.sfx(T("rose about eleven"), "coin", -15);
  K.sfx(T("pointed to growth"), "pop", -19); K.sfx(T("size and direction"), "pop", -17); K.sfx(T("and direction"), "pop", -17);

  // ---- what it doesn't tell us ----
  const NY = 1400;
  A(`<div class="big" style="font-size:84px">What the number <span class="red">doesn't</span> tell us</div>`, 960, NY, T("doesn't tell us"), { center: true, kind: "pop" });
  [["Delta's profit on the agreement", T("how much profit")], ["the price of a single mile", T("price of a single")], ["what any one customer saved on a trip", T("any one customer")]].forEach(([tx, t], i) => {
    A(`<div class="paper" style="width:1300px;box-sizing:border-box;padding:24px 36px;font:900 58px/1.1 Fraunces,serif;display:flex;gap:30px;align-items:center"><span style="color:#C8372C">✗</span>${tx}</div>`,
      310, NY + 160 + i * 150, t, { kind: "left" });
    K.sfx(t, "buzz", -19);
  });
  A(`<div class="hand amber" style="font-size:66px">it measures the scale of the relationship — not what each side kept</div>`, 960, NY + 640, T("measures the scale"), { center: true });
  K.sfx(T("measures the scale"), "pop", -17);

  // ---- compensation ≠ profit, the store-receipt analogy ----
  const QY = 2400;
  A(`<div class="huge" style="font-size:118px;letter-spacing:-2px">Partnership compensation <span class="red">≠</span> profit</div>`, 960, QY, T("misleading"), { center: true, kind: "slam", rot: -1 });
  K.sfx(T("misleading"), "stamp", -11); K.hit(T("misleading") + .05, 12);
  A(`<div class="hand red" style="font-size:58px">✗ "the card makes more money than flying"</div>`, 960, QY + 170, T("credit card makes more"), { center: true });
  K.sfx(T("credit card makes more"), "buzz", -18);
  A(`<div class="rcpt" style="width:600px;height:380px"><div class="hd">STORE RECEIPT</div><div class="ttl">the total</div>
      <div class="mono" style="font-size:34px;margin-top:30px;color:#7B7F88;white-space:normal">what came in from customers</div></div>`, 220, QY + 300, T("store receipt"), { kind: "drop", rot: -2 });
  A(`<div class="paper" style="width:600px;height:380px;box-sizing:border-box;padding:34px 40px;background:#45C486;color:#0F2E1F"><div class="label" style="color:#0F2E1F">OWNER</div>
      <div class="ttl" style="font:700 64px/1 Caveat,cursive;margin-top:6px">took home</div><div class="mono" style="font-size:34px;margin-top:30px;white-space:normal">what was left after expenses</div></div>`, 1100, QY + 300, T("owner took home"), { kind: "drop", rot: 2 });
  A(`<div class="big amber" style="font-size:150px">≠</div>`, 960, QY + 380, T("owner took home") + .4, { center: true, kind: "pop" });
  A(`<div class="hand" style="font-size:62px">neither is useless — they answer different questions</div>`, 960, QY + 740, T("neither number"), { center: true });
  K.sfx(T("store receipt"), "print", -16); K.sfx(T("owner took home"), "print", -16); K.sfx(T("neither number"), "pop", -18);

  // ---- flying and the card make each other more valuable ----
  const LY = 3550;
  A(`<div class="big" style="font-size:80px">They make each other <span class="green">more valuable</span></div>`, 960, LY - 260, T("make each other"), { center: true, kind: "pop" });
  A(`<div class="node" style="min-width:560px;font-size:56px"><small>FLYING</small>planes &amp; routes</div>`, 120, LY, T("planes and routes"), { kind: "pop" });
  A(`<div class="node" style="min-width:560px;font-size:56px"><small>THE CARD</small>everyday purchases</div>`, 1240, LY, T("the card gives"), { kind: "pop" });
  arrow(700, LY + 40, 1220, LY + 40, T("reason to want") - .2, { bend: .15, color: "#45C486", width: 8 });
  A(`<div class="hand green" style="font-size:54px">a reason to want Delta miles</div>`, 960, LY - 110, T("reason to want"), { center: true });
  arrow(1220, LY + 170, 700, LY + 170, T("reason to think"), { bend: .15, color: "#FFC24B", width: 8 });
  A(`<div class="hand amber" style="font-size:54px">a reason to think about Delta on days you don't leave town</div>`, 960, LY + 300, T("reason to think"), { center: true });
  K.sfx(T("make each other"), "pop", -15); K.sfx(T("planes and routes"), "pop", -17); K.sfx(T("the card gives"), "pop", -17);
  K.sfx(T("reason to want") - .2, "whoosh", -19); K.sfx(T("reason to think"), "whoosh", -19);

  cam([[S - .3, 960, 470, .98], [T("doesn't tell us") - .4, 960, 1750, .95], [T("misleading") - .5, 960, 2800, .88],
       [T("the more interesting") - .3, 960, 3500, .95], [s.end + .1, 960, 3520, 1.0]]);
  K.beats([S, T("here's what the"), T("that's why it"), T("the more interesting")]);
  [T("doesn't tell us") - .5, T("misleading") - .6, T("the more interesting") - .4].forEach((t) => K.sfx(t, "whoosh", -20));
};
