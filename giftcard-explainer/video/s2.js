// Scene 2 — Customer 1, the Tuesday regular: he was coming anyway, same $100 dinner, card used up. Four questions;
// the report says $100, the restaurant actually got $80, and would have got $100 without the offer.
SCENES[2] = function (K, C) {
  const s = C.scene(2, SX(2), 0), { T, A, arrow, loop, cam } = s, S = s.start, U = UI(K, s);
  U.day(960, 120, "TUESDAY", T("on tuesday"));
  A(`<div class="chip">CUSTOMER 1</div>`, 960, 210, S, { center: true, kind: "fade" });
  A(ART.person(220, "#FFC24B"), 220, 360, T("you recognize him"), { kind: "left" });
  A(`<div class="who" style="background:#F7E8C6">THE REGULAR</div>`, 330, 740, T("he orders from you"), { center: true, kind: "slam" });
  K.sfx(T("he orders from you"), "stamp", -15);
  A(`<div class="paper" style="width:640px;padding:30px 40px;box-sizing:border-box"><div class="label">HIS PLAN THIS WEEK</div>
     <div style="font:900 60px/1.1 Fraunces,serif;margin-top:12px">Family dinner</div><div style="font:900 96px/1 Fraunces,serif;color:#E0473F;margin-top:8px">$100</div></div>`,
    700, 360, T("a hundred dollars on a family"), { kind: "drop", rot: 2 });
  K.sfx(T("a hundred dollars on a family"), "print", -15);
  A(`<div class="bubble">📧 $100 card for $80</div>`, 1420, 420, T("then your email"), { kind: "pop" }); K.sfx(T("then your email"), "ding", -17);
  // ---- the purchase and the dinner ----
  const BY = 1250;
  A(ART.card(420), 160, BY + 40, T("he bought the gift"), { kind: "drop", rot: -5 });
  A(`<div class="hand green">he pays you $80</div>`, 180, BY + 340, T("he bought the gift") + .3, { kind: "left" });
  K.sfx(T("he bought the gift"), "coin", -15);
  A(`<div class="paper" style="width:560px;padding:30px 40px;box-sizing:border-box"><div class="label">TONIGHT · SAME DINNER</div><div style="font:900 96px/1 Fraunces,serif;margin-top:10px">$100</div></div>`,
    700, BY + 60, T("tonight he orders"), { kind: "drop" });
  K.sfx(T("tonight he orders"), "print", -15);
  A(`<div class="label" style="color:#F7E8C6">PAID WITH:</div>`, 1360, BY + 40, T("he pays with the card"), { kind: "fade" });
  const bal = A(`<div style="font:900 120px/1 Fraunces,serif;color:#F7E8C6">card: $100</div>`, 1360, BY + 100, T("he pays with the card"), { kind: "pop" });
  const t0 = T("theres nothing left");
  K.tick((t) => { const p = K.clamp((t - t0) / .8); bal.firstElementChild.textContent = "card: $" + Math.round(100 * (1 - p)); bal.firstElementChild.style.color = p >= 1 ? "#FF6A5C" : "#F7E8C6"; });
  K.sfx(t0, "buzz", -18);
  // ---- four questions ----
  const QY = 2400;
  A(`<div class="hand amber">what did the promotion change?</div>`, 960, QY, T("ask yourself"), { center: true, kind: "fade" });
  U.q(300, QY + 160, "✗", "no", "Brought him in?", T("did it bring him in"));
  U.ans(1240, QY + 160, "no · already coming", T("no he was"), "#FF6A5C");
  U.q(300, QY + 300, "✗", "no", "Got him to order more?", T("did it get him to order"));
  U.ans(1240, QY + 300, "no · same dinner", T("no same dinner"), "#FF6A5C");
  U.q(300, QY + 440, "✓", "yes", "Got you paid earlier?", T("did it get you paid"));
  U.ans(1240, QY + 440, "yes · by a couple of days", T("yes by a couple"), "#45C486");
  U.q(300, QY + 580, "$", "cost", "What did it cost?", T("what did that cost"));
  U.ans(1240, QY + 580, "$20", T("twenty dollars"), "#FFC24B", 96);
  K.hit(T("twenty dollars") + .05, 8);
  ["no he was", "no same dinner"].forEach((p) => K.sfx(T(p), "buzz", -19)); K.sfx(T("yes by a couple"), "ding", -17); K.sfx(T("twenty dollars"), "stamp", -14);
  // ---- report vs reality ----
  const RY = 3550;
  A(`<div class="paper" style="width:620px;padding:30px 40px;box-sizing:border-box"><div class="label">PROMO REPORT</div><div style="font:900 56px/1.1 Fraunces,serif;margin-top:12px">Gift card order:</div><div style="font:900 110px/1 Fraunces,serif;color:#45C486">$100 🎉</div></div>`,
    140, RY, T("put a hundreddollar order"), { kind: "drop", rot: -3 });
  K.sfx(T("put a hundreddollar order"), "print", -15);
  A(`<div class="xline" style="font-size:90px">✗</div>`, 640, RY + 170, T("you didnt get a hundred"), { kind: "slam" }); K.sfx(T("you didnt get a hundred"), "buzz", -17);
  U.ledger(900, RY - 20, 860, 470, "WHAT YOU ACTUALLY GOT", T("you didnt get a hundred"), {});
  U.row(960, RY + 70, 740, "from this customer", "$80", T("you got eighty"), { style: "color:#E0473F" });
  U.row(960, RY + 190, 740, "without the offer", "$100", T("without the offer"));
  A(`<div class="label">IN THIS SCENARIO · HYPOTHETICAL</div>`, 960, RY + 330, T("in this scenario"), { kind: "fade" });
  A(`<div style="text-align:center"><div class="big">WHICH customers</div><div class="hand amber" style="font-size:70px">not <s>how many</s></div></div>`, 960, RY + 640, T("which customers not"), { center: true, kind: "slam" });
  K.sfx(T("which customers not"), "stamp", -13); K.hit(T("which customers not") + .05, 10);
  A(`<div class="hand" style="font-size:52px">a great response… from people who didn’t need a discount</div>`, 960, RY + 860, T("a promotion can get"), { center: true, kind: "fade" });
  // ---- hold that answer ----
  const HY = 4700;
  A(`<div class="btn go" style="font-size:64px">SEND?</div>`, 760, HY, T("if your first instinct"), { center: true, kind: "pop" });
  A(`<div class="hand amber" style="font-size:80px">still?</div>`, 1100, HY - 10, T("would you still"), { center: true, kind: "pop", rot: -5 });
  A(`<div class="paper" style="padding:22px 36px;background:#FFE58A;transform:rotate(-3deg)"><div style="font:700 70px/1 Caveat,cursive">hold that answer…</div></div>`, 960, HY + 220, T("hold that answer"), { center: true, kind: "drop" });
  K.sfx(T("if your first instinct"), "pop", -16); K.sfx(T("hold that answer"), "print", -16);
  U.shots([[S, 960, 540, 1.0], [T("he bought the gift") - .4, 960, BY + 300, 1.0], [T("ask yourself") - .4, 960, QY + 340, 1.0],
       [T("you could put") - .3, 960, RY + 230, 1.0], [T("this is why your") - .3, 960, RY + 640, .95], [T("if your first instinct") - .4, 960, HY + 120, 1.1], [s.end + .1, 960, HY + 120, 1.14]], s.end);
  K.beats([S, T("he bought the gift"), T("ask yourself"), T("you could put"), T("if your first instinct")]);
  [T("he bought the gift"), T("ask yourself"), T("you could put"), T("if your first instinct")].forEach((t) => K.sfx(t - .6, "whoosh", -20));
};
