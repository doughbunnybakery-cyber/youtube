// Scene 8 — Back at the checkout, then the end card. The same counter as Scene 1; the shopper, store,
// American Express and Delta connected (Delta only through American Express); a ticket vs. a card;
// end card with the comment question and the McDonald's teaser (space left for YouTube end-screen elements).
SCENES[8] = function (K, C) {
  const s = C.scene(8, 4400, 11600), { T, Te, A, E, arrow, loop, cam } = s, S = s.start;
  buildCheckout(K, s, { eggs: S + .2, coffee: S + .55, card: S + 1.0, beltStop: S + 1.5 });

  // ---- four parties, one checkout: store - you - American Express - Delta (no store-to-Delta link) ----
  const NY = -440, W = 400, X = [40, 520, 1000, 1480];
  const party = (i, sm, big, sub, at, col) => { A(`<div class="node" style="width:${W}px;height:270px;font-size:50px;border-color:${col};white-space:normal"><small>${sm}</small>${big}
      <div class="hand" style="font-size:46px;color:#1F8A57;margin-top:8px;white-space:normal;line-height:1">${sub}</div></div>`, X[i], NY, at, { kind: "pop" }); K.sfx(at, "pop", -16); };
  const link = (i, lab, at, col) => { arrow(X[i] + W + 6, NY + 135, X[i + 1] - 6, NY + 135, at, { color: col, width: 7, dur: .35 });
    A(`<div class="hand" style="font-size:46px;color:${col}">${lab}</div>`, X[i] + W + 40, NY - 70, at + .2, { center: true }); };
  party(0, "THE STORE", "Grocery store", "✓ made a grocery sale", T("made a grocery sale") - .3, "#23262D");
  party(1, "THE SHOPPER", "You", "✓ earned a reward", T("made a grocery sale") + .1, "#23262D");
  link(0, "grocery sale", T("made a grocery sale") + .4, "#F7E8C6");
  party(2, "THE CARD COMPANY", "American Express", "✓ the transaction is on its card", T("got the transaction") - .3, "#23262D");
  link(1, "on its card", T("got the transaction"), "#F7E8C6");
  loop(X[1] - 10, NY + 88, W + 20, 100, "#45C486", T("earned a reward"));
  party(3, "THE AIRLINE", "Delta", "business relationship behind the reward", T("delta had a business") - .2, "#B7790B");
  link(2, "agreement", T("behind that reward"), "#FFC24B");
  A(`<div class="hand" style="font-size:58px">no one at this checkout was buying a flight</div>`, 1000, 1000, T("no one at that"), { center: true });
  K.sfx(T("behind that reward"), "whoosh", -19); K.sfx(T("no one at that"), "pop", -18);

  // ---- a ticket vs. a card ----
  const TY = 1500;
  A(`<div class="big" style="font-size:84px">Why airlines care so much about credit cards</div>`, 960, TY - 200, T("that's why airlines"), { center: true, kind: "pop" });
  A(`<div class="paper" style="width:760px;box-sizing:border-box;padding:30px 36px"><div class="label">A PLANE TICKET</div>
      <div style="font:900 58px/1.1 Fraunces,serif;margin-top:10px">a customer for <span style="color:#B7790B">a trip</span></div></div>`, 140, TY, T("a plane ticket gives"), { kind: "drop", rot: -1 });
  A(`<div class="paper" style="width:760px;box-sizing:border-box;padding:30px 36px;background:#45C486;color:#0F2E1F"><div class="label" style="color:#0F2E1F">A REWARDS CARD</div>
      <div style="font:900 58px/1.1 Fraunces,serif;margin-top:10px">a place in your mind <span style="color:#FFFDF7">between trips</span></div></div>`, 1020, TY, T("a rewards card"), { kind: "drop", rot: 1 });
  K.sfx(T("that's why airlines"), "pop", -15); K.sfx(T("a plane ticket gives"), "stamp", -16); K.sfx(T("a rewards card"), "stamp", -16);
  A(`<div style="text-align:center"><svg width="150" height="174" viewBox="0 0 100 116"><rect x="18" y="4" width="64" height="70" rx="14" fill="#8FB3FF"/><rect x="8" y="64" width="84" height="26" rx="10" fill="#8FB3FF"/>
      <rect x="20" y="90" width="10" height="24" fill="#8FB3FF"/><rect x="70" y="90" width="10" height="24" fill="#8FB3FF"/><text x="50" y="48" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="22" fill="#1F2B40">24A</text></svg></div>`,
    420, TY + 330, T("seat twentyfour"), { kind: "pop" });
  A(`<div class="hand" style="font-size:58px">not just the person in seat 24A…</div>`, 520, TY + 540, T("seat twentyfour") + .2, { center: true });
  A(`<div class="tag yes" style="font-size:80px">American Express</div>`, 1400, TY + 380, T("it's american express"), { center: true, kind: "slam", rot: -2 });
  K.sfx(T("seat twentyfour"), "pop", -17); K.sfx(T("it's american express"), "stamp", -12); K.hit(T("it's american express") + .05, 10);

  // ---- end card ----
  const EY = 3200, Q = T("here's the question");
  A(`<div class="label" style="color:rgba(247,232,198,.85);font-size:40px;letter-spacing:10px">THE BUSINESS RECEIPT</div>`, 960, EY - 420, Q - .2, { center: true, kind: "fade" });
  A(`<div class="rcpt" style="width:900px;height:640px;padding:40px 50px"><div class="hd">YOUR TURN · COMMENTS</div>
      <div style="font:900 62px/1.12 Fraunces,serif;color:#23262D;margin-top:22px">Have airline miles ever made you book a flight you wouldn't have picked otherwise?</div>
      <div class="hand" style="font-size:54px;color:#7B7F88;margin-top:26px">what tipped the decision?</div></div>`, 60, EY - 330, Q + .2, { kind: "drop", rot: -1 });
  [["the miles", "#45C486"], ["a card perk", "#FFC24B"], ["a better price elsewhere", "#8FB3FF"]].forEach(([w, col], i) =>
    A(`<div class="tag" style="background:${col};color:#1F2B40;font-size:44px;padding:14px 26px 18px">${w}</div>`, 120 + [0, 250, 560][i], EY + 360, T("the miles a card") + i * .9, { kind: "pop" }));
  K.sfx(Q + .2, "print", -15); [0, 1, 2].forEach((i) => K.sfx(T("the miles a card") + i * .9, "pop", -17));
  // next-up tile (leaves room for a YouTube end-screen video element over it)
  A(`<div style="width:860px;height:484px;box-sizing:border-box;border:6px dashed rgba(247,232,198,.55);border-radius:22px;padding:40px 46px;background:rgba(20,28,43,.5)">
      <div class="chip" style="display:inline-block;font-size:36px">NEXT UP</div>
      <div style="font:900 58px/1.1 Fraunces,serif;color:#F7E8C6;margin-top:26px">Why McDonald's cares so much about the property underneath its restaurants</div></div>`,
    1000, EY - 330, T("next up"), { kind: "fly", from: [300, 0], dur: .5 });
  K.sfx(T("this is the business"), "ding", -15); K.sfx(T("next up"), "whoosh", -18);

  cam([[S - .3, 960, 480, 1.05], [T("made a grocery sale") - .5, 980, 120, .8], [T("that's why airlines") - .4, 960, 1720, .92],
       [Q - .4, 960, EY, 1.0], [TL.total, 960, EY, 1.03]]);
  K.beats([S, T("the grocery store made"), T("that's why airlines"), Q]);
  [T("made a grocery sale") - .6, T("that's why airlines") - .5, Q - .5].forEach((t) => K.sfx(t, "whoosh", -20));
};
