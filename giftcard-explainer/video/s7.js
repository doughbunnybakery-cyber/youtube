// Scene 7 — What I'd test instead: an offer built for the empty Wednesday (small, clearly labeled, limited tables,
// clear price; no price invented). Sell-outs can be regulars trading down. Three questions beat "100 people clicked buy".
SCENES[7] = function (K, C) {
  const s = C.scene(7, SX(7), 0), { T, A, arrow } = s, S = s.start, U = UI(K, s);
  A(`<div class="label" style="color:#F7E8C6">IF MY PROBLEM IS…</div>`, 960, 130, S, { center: true, kind: "fade" });
  A(`<div class="big" style="font-size:100px">an empty room on Wednesday</div>`, 960, 200, T("an empty dining room"), { center: true, kind: "pop" });
  K.sfx(T("an empty dining room"), "pop", -16);
  A(`<div class="hand amber" style="font-size:64px">→ test an offer built for Wednesday</div>`, 960, 360, T("an offer built"), { center: true, kind: "left" });
  A(`<div class="xline" style="font-size:66px"><s>$100 of future spending, to anyone who opens the email</s></div>`, 960, 500, T("forget selling"), { center: true, kind: "fade" });
  K.sfx(T("forget selling"), "buzz", -18);
  A(`<div class="paper" style="width:900px;padding:36px 46px;box-sizing:border-box;transform:rotate(-1deg)"><div class="label">WEDNESDAY ONLY</div>
     <div style="font:900 84px/1.05 Fraunces,serif;margin-top:10px">Dinner Special</div><div style="font:700 32px 'JetBrains Mono',monospace;color:#5E687A;margin-top:10px">small · clearly labeled</div></div>`,
    510, 640, T("try a small"), { kind: "drop" });
  K.sfx(T("try a small"), "print", -15);
  [["limit it to", "✓ a few tables"], ["make the price clear", "✓ price stated clearly"], ["see who actually", "→ see who books"]].forEach(([p, l], i) => {
    A(`<div class="chip">${l}</div>`, 1460, 640 + i * 90, T(p), { kind: "left" }); K.sfx(T(p), "tick", -16); });
  // ---- selling out isn't the test ----
  const BY = 1500;
  A(`<div class="paper" style="padding:22px 36px"><div style="font:900 64px Fraunces,serif">SOLD OUT! <span style="color:#E0473F">≠</span> it worked</div></div>`, 960, BY, T("the test isnt"), { center: true, kind: "slam" });
  K.sfx(T("the test isnt"), "stamp", -14);
  A(ART.person(150, "#FFC24B"), 300, BY + 200, T("your regulars switched"), { kind: "pop" });
  A(`<div class="who" style="background:#F7E8C6">REGULARS</div>`, 375, BY + 450, T("your regulars switched"), { center: true, kind: "fade" });
  A(`<div class="node" style="font-size:44px"><small>WEDNESDAY · BEFORE</small>full price</div>`, 620, BY + 230, T("paying full price"), { kind: "pop" });
  arrow(1000, BY + 300, 1260, BY + 300, T("to paying less"), { color: "#FF6A5C" });
  A(`<div class="node" style="font-size:44px"><small>WEDNESDAY · NOW</small>paying less</div>`, 1290, BY + 230, T("to paying less"), { kind: "pop" });
  K.sfx(T("to paying less"), "buzz", -17);
  A(`<div class="hand" style="font-size:54px">you learned something… just not what you hoped</div>`, 960, BY + 560, T("you learned something"), { center: true, kind: "fade" });
  // ---- what I'd want to know ----
  const CY = 2600;
  U.ledger(160, CY, 980, 660, "WHAT I’D WANT TO KNOW", T("id want to know"), {});
  K.sfx(T("id want to know"), "print", -15);
  U.q(220, CY + 130, "?", "cost", "empty seats otherwise?", T("those seats would have"), { fs: 46 });
  U.q(220, CY + 270, "?", "cost", "extra cost to serve them?", T("how much extra"), { fs: 46 });
  U.q(220, CY + 410, "?", "cost", "turned anyone away?", T("turn anyone away"), { fs: 46 });
  s.root.querySelectorAll(".ledger .q, .q").forEach((q) => { q.style.color = "#23262D"; });
  A(`<div class="hand" style="font-size:50px;color:#5E687A">one night ≠ perfect… but more</div>`, 260, CY + 560, T("i wouldnt know that"), { kind: "fade" });
  A(`<div class="paper" style="width:600px;padding:30px 36px;box-sizing:border-box;transform:rotate(3deg)"><div class="label">EMAIL REPORT</div><div style="font:900 64px/1.1 Fraunces,serif;margin-top:8px">100 people clicked BUY</div></div>`,
    1240, CY + 120, T("an email report"), { kind: "drop" });
  A(`<div class="hand amber" style="font-size:60px">← tells you less</div>`, 1280, CY + 420, T("clicked buy"), { kind: "left" });
  K.sfx(T("an email report"), "print", -16);
  U.shots([[S, 960, 560, 1.0], [T("the test isnt") - .2, 960, BY + 300, 1.0], [T("id want to know") - .2, 960, CY + 330, 1.0]], s.end);
  K.beats([S, T("the test isnt"), T("id want to know")]);
  [T("the test isnt"), T("id want to know")].forEach((t) => K.sfx(t - .7, "whoosh", -20));
};
