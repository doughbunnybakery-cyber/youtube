// Scene 8 — If the problem is cash before a bill: a different question. Same promotion, two problems. The final call
// (facts known / unknown, three buttons), comments prompt, and the closing line. The video ends on the final line.
SCENES[8] = function (K, C) {
  const s = C.scene(8, SX(8), 0), { T, A } = s, S = s.start, U = UI(K, s);
  A(`<div class="label" style="color:#F7E8C6">IF MY PROBLEM WAS…</div>`, 960, 110, S, { center: true, kind: "fade" });
  A(`<div class="paper" style="padding:20px 36px;transform:rotate(-2deg)"><div style="font:900 64px Fraunces,serif">🧾 a bill coming due</div></div>`, 960, 170, T("i needed cash"), { center: true, kind: "drop" });
  K.sfx(T("i needed cash"), "print", -15);
  A(`<div class="node" style="width:820px;white-space:normal;font-size:46px"><small>NOT THIS QUESTION</small>“Can I raise $8,000 this weekend?”</div>`, 140, 420, T("can i raise"), { kind: "pop" });
  A(`<div class="hand amber" style="font-size:54px">already know: yes (in this example)</div>`, 160, 700, T("i already know"), { kind: "left" });
  A(`<div class="node" style="width:820px;white-space:normal;font-size:46px;border-color:#45C486"><small>THIS QUESTION</small>“After I pay that bill, what covers food &amp; labor when the cards come back?”</div>`, 990, 420, T("after i pay"), { kind: "pop" });
  K.sfx(T("can i raise"), "pop", -16); K.sfx(T("after i pay"), "pop", -15);
  A(`<div class="big" style="font-size:84px">same promotion · <span class="amber">two problems</span></div>`, 960, 880, T("same promotion"), { center: true, kind: "slam" });
  K.sfx(T("two different problems"), "stamp", -14);
  // ---- final call ----
  const BY = 1300;
  A(`<div class="chip" style="font-size:40px">YOUR FINAL CALL · YOU’RE THE OWNER</div>`, 960, BY, T("heres your final call"), { center: true, kind: "slam" });
  K.sfx(T("heres your final call"), "stamp", -13); K.hit(T("heres your final call") + .05, 10);
  U.q(260, BY + 130, "✓", "yes", "100 cards can sell by tonight", T("you can sell a hundred"));
  U.q(260, BY + 250, "✓", "yes", "the cash arrives tomorrow", T("the cash will come"));
  U.q(260, BY + 370, "?", "cost", "who’s buying them?", T("you dont know whether"));
  [["new customers", "new customers"], ["regulars or", "regulars"], ["a mix", "a mix"]].forEach(([p, l], i) => {
    A(`<div class="chip" style="background:#F7E8C6">${l}</div>`, [1000, 1360, 1610][i], BY + 375, T(p), { kind: "pop" }); K.sfx(T(p), "tick", -16); });
  K.sfx(T("you can sell a hundred"), "ding", -18); K.sfx(T("the cash will come"), "ding", -18);
  [["send it", "go", "SEND IT"], ["change the offer", "alt", "CHANGE THE OFFER"], ["close the laptop", "stop", "CLOSE THE LAPTOP"]].forEach(([p, c, l], i) => {
    A(`<div class="btn ${c}" style="font-size:44px">${l}</div>`, [380, 950, 1560][i], BY + 620, T(p), { center: true, kind: "slam", rot: (i - 1) * 2 }); K.sfx(T(p), "stamp", -14); });
  A(`<div class="hand" style="font-size:58px">💬 your call → comments</div>`, 960, BY + 780, T("put your call"), { center: true, kind: "fade" });
  A(`<div class="hand amber" style="font-size:52px">what would change your mind?</div>`, 960, BY + 870, T("what would change"), { center: true, kind: "fade" });
  // ---- end card ----
  const EY = 2400;
  A(`<div style="font:800 40px 'JetBrains Mono',monospace;letter-spacing:10px;color:#F7E8C6">THE BUSINESS RECEIPT</div>`, 960, EY, T("this is the business"), { center: true, kind: "fade" });
  A(ART.card(400), 760, EY + 110, T("that hundreddollar card"), { kind: "drop", rot: -4 });
  K.sfx(T("that hundreddollar card"), "swish", -17);
  A(`<div class="xline" style="font-size:70px;color:#F7E8C6"><s>one deal</s></div>`, 960, EY + 420, T("wasnt one deal"), { center: true, kind: "pop" });
  const tD = T("it was a different");
  [["#FFC24B", "regular"], ["#45C486", "new group"], ["#5B7DB8", "full-price night"], ["#E0473F", "the stack"]].forEach(([c, l], i) => {
    const x = 330 + i * 420, t = tD + .4 + i * .35;
    A(`<div style="text-align:center"><div style="width:180px;height:250px;margin:0 auto;border:8px solid #F7E8C6;border-bottom:none;border-radius:12px 12px 0 0;display:flex;align-items:flex-end;justify-content:center">${ART.person(100, c)}</div><div class="label" style="color:#F7E8C6;margin-top:10px">${l}</div></div>`, x, EY + 520, t, { center: true, kind: "pop" });
    K.sfx(t, "pop", -18); });
  A(`<div class="hand amber" style="font-size:66px">a different deal every time someone walked through the door</div>`, 960, EY + 860, T("every time someone"), { center: true, kind: "fade" });
  U.shots([[S, 960, 560, 1.0], [T("heres your final call") - .2, 960, BY + 420, 1.0], [T("this is the business") - .2, 960, EY + 470, 1.0]], s.end);
  K.beats([S, T("heres your final call"), T("this is the business")]);
  [T("heres your final call"), T("this is the business")].forEach((t) => K.sfx(t - .7, "whoosh", -20));
};
