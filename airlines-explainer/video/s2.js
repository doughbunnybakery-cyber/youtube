// Scene 2 — Follow the purchase, then follow the miles.
// Two separate receipts: (1) shopper / store / card issuer, (2) American Express <-> Delta agreement.
// The miles reward sits in its own box. No arrow ever runs from the store to Delta, and no fee or per-mile amount is shown.
SCENES[2] = function (K, C) {
  const s = C.scene(2, 4400, 0), { T, Te, A, E, arrow, loop, cam } = s;
  const S = s.start, INK = "#23262D", GRN = "#1F8A57", AMB = "#B7790B";
  const node = (small, big) => `<div class="node" style="width:250px"><small>${small}</small>${big}</div>`;

  // ---- receipt 1: the purchase you see ----
  const R1 = [80, 80];
  A(`<div class="rcpt" style="width:840px;height:820px"><div class="hd">RECEIPT 1</div><div class="ttl">your grocery purchase</div></div>`, ...R1, S - .2, { kind: "drop", rot: -1 });
  K.sfx(S + .05, "print", -16);
  A(node("SHOPPER", "You"), R1[0] + 50, R1[1] + 230, T("you see") - .2, { kind: "pop" });
  A(node("SUPERMARKET", "Store"), R1[0] + 545, R1[1] + 230, T("the store") - .3, { kind: "pop" });
  A(node("CARD ISSUER", "American<br>Express"), R1[0] + 305, R1[1] + 560, T("charge appears") - .4, { kind: "pop" });
  K.sfx(T("you see") - .2, "pop", -18); K.sfx(T("the store") - .3, "pop", -18); K.sfx(T("charge appears") - .4, "pop", -18);
  arrow(R1[0] + 305, R1[1] + 300, R1[0] + 535, R1[1] + 300, T("pay by card"), { color: INK, width: 6 });
  A(`<div class="mlab">pays by card</div>`, R1[0] + 420, R1[1] + 236, T("pay by card") + .2, { center: true, kind: "fade" });
  A(`<div class="mlab inkg">✓ paid for groceries</div>`, R1[0] + 640, R1[1] + 408, T("gets paid"), { center: true });
  K.sfx(T("pay by card"), "tick", -16); K.sfx(T("gets paid"), "coin", -17);
  arrow(R1[0] + 330, R1[1] + 556, R1[0] + 170, R1[1] + 400, T("charge appears"), { color: INK, width: 6, bend: -.15 });
  A(`<div class="mlab" style="text-align:right">charge on<br>your account</div>`, R1[0] + 30, R1[1] + 470, T("charge appears") + .3, { kind: "fade" });
  K.sfx(T("charge appears"), "print", -18);
  const feeArrowT = T("merchant pays");
  arrow(R1[0] + 680, R1[1] + 450, R1[0] + 545, R1[1] + 580, feeArrowT, { color: AMB, width: 6, bend: -.15 });
  const feeLab = A(`<div class="mlab inka">fee to accept<br>the card</div>`, R1[0] + 590, R1[1] + 590, feeArrowT + .3, { kind: "fade" });
  K.sfx(feeArrowT, "tick", -16);
  A(`<div class="chip" style="background:#D9D0BE">DELTA: NOT ON THIS RECEIPT</div>`, R1[0] + 420, R1[1] + 745, T("not a direct payment"), { center: true, kind: "pop" });
  K.sfx(T("not a direct payment"), "stamp", -15);

  // ---- receipt 2: the deal behind the scenes ----
  const R2 = [1000, 80];
  A(`<div class="rcpt" style="width:840px;height:820px"><div class="hd">RECEIPT 2</div><div class="ttl">behind the scenes</div></div>`, ...R2, T("second transaction") - .3, { kind: "drop", rot: 1 });
  K.sfx(T("second transaction") - .3, "print", -16);
  A(node("CARD COMPANY", "American<br>Express"), R2[0] + 40, R2[1] + 280, T("delta and american express"), { kind: "pop" });
  A(node("AIRLINE", "Delta"), R2[0] + 555, R2[1] + 280, T("delta and american express") + .5, { kind: "pop" });
  K.sfx(T("delta and american express"), "pop", -18); K.sfx(T("delta and american express") + .5, "pop", -18);
  A(`<div class="mlab" style="text-align:center;font-size:30px;padding:10px 14px;border:3px solid #23262D;border-radius:8px;background:#fff">marketing<br>agreement</div>`,
    R2[0] + 420, R2[1] + 312, T("marketing agreement"), { center: true, kind: "pop" });
  K.sfx(T("marketing agreement"), "stamp", -17);
  arrow(R2[0] + 575, R2[1] + 270, R2[0] + 275, R2[1] + 270, T("sells miles"), { color: GRN, width: 6, bend: .22 });
  A(`<div class="mlab inkg">miles</div>`, R2[0] + 425, R2[1] + 168, T("sells miles") + .3, { center: true, kind: "fade" });
  arrow(R2[0] + 275, R2[1] + 430, R2[0] + 575, R2[1] + 430, T("to american express") + .2, { color: INK, width: 6, bend: .22 });
  A(`<div class="mlab">payment</div>`, R2[0] + 425, R2[1] + 500, T("to american express") + .5, { center: true, kind: "fade" });
  K.sfx(T("sells miles"), "whoosh", -20); K.sfx(T("to american express") + .2, "whoosh", -21);
  // the deal covers more than miles
  A(`<div class="label">THE DEAL COVERS</div>`, R2[0] + 380, R2[1] + 590, T("deal also covers"), { kind: "fade" });
  [["• miles", T("more than miles")], ["• use of the Delta brand", T("delta brand") - .2], ["• certain travel benefits", T("certain travel")]].forEach(([tx, t], i) => {
    A(`<div class="mlab" style="font-size:30px">${tx}</div>`, R2[0] + 380, R2[1] + 636 + i * 50, t, { kind: "left" }); K.sfx(t, "tick", -18); });

  // ---- the miles reward, separate from both receipts ----
  const reward = T("reward eligible");
  arrow(R2[0] + 120, R2[1] + 470, 1060, 975, reward - .3, { color: "#45C486", width: 7, bend: -.12 });
  A(`<div class="paper" style="width:400px;box-sizing:border-box;padding:18px 26px;background:#45C486;color:#0F2E1F;font:900 50px/1 'Fraunces',serif;text-align:center">
      <div class="label" style="color:#0F2E1F">YOUR ACCOUNT</div>+ miles</div>`, 860, 975, reward, { kind: "pop" });
  A(`<div class="hand green" style="font-size:52px">reward for eligible spending</div>`, 1290, 1000, reward + .5, { kind: "left" });
  K.sfx(reward, "sparkle", -18);

  // ---- two receipts: one you see, one you don't ----
  A(`<div class="hand green" style="font-size:60px">👁 you see this one</div>`, 500, -10, T("see the first receipt"), { center: true, until: T("merchant fee and") - .2 });
  loop(820, 955, 480, 160, "#45C486", T("miles in your account"));
  K.sfx(T("see the first receipt"), "pop", -18);
  const red = E(`<div style="position:relative;width:840px;height:820px"><div class="redact"></div>
      <div class="hand" style="position:absolute;left:0;right:0;top:330px;text-align:center;font-size:76px">you don't see this one</div></div>`, R2[0], R2[1]);
  K.animate(red, T("don't see the second"), { kind: "fade", dur: .35, until: T("merchant fee and") - .2 });
  K.sfx(T("don't see the second"), "whoosh", -19);
  A(`<div class="hand red" style="font-size:54px">grocery total ⇏ what Amex paid Delta</div>`, 470, 960, T("can't use your grocery"), { center: true, until: T("that distinction") });
  K.sfx(T("can't use your grocery"), "buzz", -18);
  // merchant fee vs. airline agreement
  const two = T("merchant fee and");
  loop(R1[0] + 565, R1[1] + 570, 290, 120, "#FFC24B", two);
  loop(R2[0] + 320, R2[1] + 290, 210, 120, "#FFC24B", T("airline agreement"));
  A(`<div class="big amber" style="font-size:170px;text-shadow:0 6px 18px rgba(0,0,0,.5)">≠</div>`, 960, 300, T("two different things"), { center: true, kind: "pop" });
  A(`<div class="hand amber" style="font-size:56px">two different things</div>`, 960, -10, T("two different things") + .2, { center: true });
  K.sfx(two, "pop", -18); K.sfx(T("two different things"), "stamp", -14); K.hit(T("two different things") + .05, 6);

  // ---- what Delta actually needs ----
  A(`<div class="hand" style="font-size:66px">Delta doesn't need the store to sell a ticket</div>`, 960, 1190, T("doesn't need"), { center: true });
  A(`<div class="hand green" style="font-size:66px">it needs a partner with a reason to reward you</div>`, 960, 1290, T("it needs a partner"), { center: true });
  A(`<div class="big" style="font-size:92px;text-align:center;line-height:1.05">What does American Express<br>get out of it?</div>`, 960, 1420, T("so what does"), { center: true, kind: "pop" });
  K.sfx(T("doesn't need"), "pop", -19); K.sfx(T("it needs a partner"), "pop", -19); K.sfx(T("so what does"), "pop", -14);

  cam([[S - .3, 500, 520, 1.18], [T("not a direct payment") + 1.5, 520, 540, 1.16],
       [T("second transaction") - .3, 1430, 520, 1.16], [T("reward eligible") - .6, 1420, 560, 1.12],
       [T("reward eligible") + .3, 1180, 640, 1.0], [T("deal also covers") - .3, 1400, 560, 1.1], [T("certain travel") + 1.2, 1420, 560, 1.12],
       [T("think of it"), 960, 530, .9], [T("that distinction") - .3, 960, 540, .92],
       [T("doesn't need") - .4, 960, 1250, 1.0], [s.end + .1, 960, 1290, 1.03]]);
  K.beats([S, T("second transaction"), T("think of it"), T("that distinction")]);
  K.sfx(T("second transaction") - .5, "whoosh", -20); K.sfx(T("think of it") - .3, "whoosh", -20); K.sfx(T("doesn't need") - .5, "whoosh", -20);
};
