// Scene 6 — The forgotten-card drawer is not a plan. Back to the laptop: the three customers on one scorecard.
// "Would I send the email?" — "Not this one."
SCENES[6] = function (K, C) {
  const s = C.scene(6, SX(6), 0), { T, A } = s, S = s.start, U = UI(K, s);
  A(ART.drawer(620), 140, 330, S + .1, { kind: "drop" });
  A(ART.card(220), 330, 300, T("forget the card"), { kind: "drop", rot: -12 });
  K.sfx(T("forget the card"), "swish", -17);
  A(`<div class="hand amber" style="font-size:64px">which drawer? when?</div>`, 900, 300, T("which drawer"), { kind: "pop" });
  K.sfx(T("which drawer"), "pop", -16);
  A(`<div class="paper" style="padding:24px 34px;transform:rotate(-2deg)"><div style="font:900 50px/1.15 Fraunces,serif">“lots of people never use it”</div></div>`, 900, 450, T("if the promotion only"), { kind: "drop" });
  A(`<div class="stamp" style="font-size:80px;transform:rotate(-6deg)">NOT A PLAN</div>`, 1000, 640, T("thats not a bet"), { kind: "slam" });
  K.sfx(T("thats not a bet"), "stamp", -13); K.hit(T("thats not a bet") + .05, 10);
  // ---- back to the laptop ----
  const BY = 1300;
  const lap = A(ART.laptop(820, `<div style="padding:34px 40px;font:700 28px 'JetBrains Mono',monospace;color:#5E687A">SUBJECT: <b style="color:#23262D">$100 gift card — yours for $80</b>
      <div class="btn go sendb" style="position:absolute;right:36px;bottom:30px;font-size:44px">SEND</div></div>`), 100, BY + 120, T("back to the laptop"), { kind: "drop" });
  K.sfx(T("back to the laptop"), "whoosh", -18);
  U.ledger(1000, BY, 820, 640, "SCORECARD", T("youve got one regular"), {});
  [["youve got one regular", "1 · regular", "paid less for a dinner he was buying anyway"],
   ["one group that filled", "2 · the group", "filled Wed · would bump full price on Sat"],
   ["and a stack of cards", "3 · the stack", "cards still out after the cash is spent"]].forEach(([p, h, d], i) => {
    A(`<div style="width:720px;white-space:normal"><div style="font:900 46px/1.1 Fraunces,serif;color:#23262D">${h}</div><div style="font:700 28px/1.3 'JetBrains Mono',monospace;color:#5E687A">${d}</div></div>`, 1050, BY + 110 + i * 160, T(p), { kind: "left" });
    K.sfx(T(p), "tick", -16); });
  A(`<div class="hand amber" style="font-size:80px">Would I send it?</div>`, 400, BY - 20, T("would i send"), { kind: "pop" });
  K.sfx(T("would i send"), "pop", -15);
  const tn = T("not this one");
  A(`<div class="stamp" style="font-size:120px;transform:rotate(-8deg)">NOT THIS ONE</div>`, 520, BY + 330, tn, { center: true, kind: "slam" });
  K.sfx(tn, "stamp", -11); K.hit(tn + .05, 16);
  const btn = lap.querySelector(".sendb");
  K.tick((t) => { btn.style.opacity = t >= tn ? .3 : 1; });
  U.shots([[S, 960, 540, 1.0], [T("back to the laptop") - .2, 960, BY + 330, .98], [tn - .1, 900, BY + 360, 1.04]], s.end);
  K.beats([S, T("back to the laptop"), tn]);
};
