// Scene 1 — The warning. Cold open on a receipt; YOU, the $49 printer, the $42 cartridge landing, the trophy.
SCENES[1] = function (K, s, CA, P) {
  const { T, Te, A, beat } = s, S = s.start, U = UI(K, s, P), BY = 1300;
  // cold open: a receipt prints down the middle of the dark
  const r = A(`<div class="rcpt" style="width:520px;font-size:30px;overflow:hidden">RECEIPT  No. 0049
--------------------------
ITEM   ONE PRINTER STORY
MOOD   GLOOMY
CHEER  NONE FOUND
--------------------------
     THANK YOU FOR
       READING ON</div>`, 700, 120, S, { kind: "fade", dur: .2, until: T("this is you") - .2 });
  K.tick((t) => { r.firstElementChild.style.height = (40 + 380 * K.out((t - S) / 2.6)) + "px"; });
  K.sfx(S + .05, "print", -14); beat(S, "cold open: a receipt prints down the dark frame", "RECEIPT No. 0049");
  U.stamp("WRONG RECEIPT", 1080, 470, T("wrong receipt"), { rot: -8, until: T("this is you") - .2 });
  // the set
  U.set(120, 90, 1680, 820, T("this is you") - .3);
  const you = CA.you({ ex: [[0, "confident"], [T("investigated by you"), "offended"], [T("your printer costs"), "confident"], [T("congratulated"), "quietly_pleased"],
    [T("the second number"), "frozen_smile"], [T("let us begin"), "quietly_pleased"]] });
  U.node(you, 300, 330, T("this is you"), { kind: "pop", beat: "YOU appears on the set (confident)", txt: "YOU" });
  U.chip("YOU", 405, 270, T("this is you"));
  U.chip("PRODUCT MANAGER", 330, 790, T("product manager"), { beat: "job label" });
  U.card(`<div class="lbl" style="color:#101C30">a printer company that</div><div style="font:800 40px Inter">DOES NOT EXIST</div>`, 760, 160, T("that does not exist"), { beat: "fictional-company card", until: T("your printer costs") - .2 });
  beat(T("investigated by you"), "YOU: offended");
  // the first price reveal (FICTIONAL PRICES label pins here)
  const pr = CA.printer({ w: 380, lcd: [[0, "READY"]] });
  U.node(pr, 760, 520, T("your printer costs"), { kind: "drop", beat: "printer drops in; FICTIONAL PRICES label appears", txt: "$49 · FICTIONAL PRICES" });
  A(P.tag("$49", 70, -6), 1000, 420, T("fortynine dollars"), { kind: "slam" }); K.sfx(T("fortynine dollars"), "coin", -15);
  U.node((() => { const d = document.createElement("div"); d.innerHTML = P.cart42(170, "$42"); return d; })(), 1300, 560, T("its replacement ink"), { kind: "drop", rot: -6, beat: "the $42 cartridge lands", txt: "$42" });
  K.sfx(T("its replacement ink") + .35, "hit", -11); K.hit(T("its replacement ink") + .38, 12);
  A(P.trophy(170, "BEST PRICE"), 820, 150, T("congratulated"), { kind: "pop" }); K.sfx(T("congratulated"), "sparkle", -16);
  beat(T("congratulated"), "trophy for the first number; YOU quietly pleased", "BEST PRICE");
  // the second number waits outside
  A(`<svg width="300" height="560" style="overflow:visible"><rect x="0" y="0" width="300" height="560" rx="14" fill="#0B1424" stroke="#FFF4DF" stroke-opacity=".35" stroke-width="6"/></svg>`, 1460, 250, T("waiting outside") - .1, { kind: "fade" });
  U.text("lbl", "OUTSIDE", 1545, 210, T("waiting outside") - .1, { kind: "fade" });
  const c2 = document.createElement("div"); c2.innerHTML = P.cart42(230, "$42");
  U.node(c2, 1510, 420, T("waiting outside"), { kind: "fly", from: [-200, 0], dur: .7, beat: "the $42 cartridge waits outside the door, looming; YOU frozen smile", txt: "$42" });
  K.sfx(T("waiting outside"), "whoosh", -20);
  // where this goes (row B)
  U.card(`<div class="lbl" style="color:#101C30;margin-bottom:18px">BY THE END OF THIS STORY</div>
    <div class="t3" style="color:#101C30;line-height:1.6">1 · sell a printer<br><span class="s2">2 · find where the money goes</span><br><span class="s3">3 · lose an argument with a calculator</span></div>`,
    160, BY + 140, T("by the end"), { beat: "agenda card, item 1" });
  const ph = P.phone(300, [[T("a calculator"), "49"], [T("a calculator") + .3, "+ 42"], [T("cracked phone"), "= ?", "color:#67E8BB"]]);
  U.node(ph, 1250, BY + 60, T("lose an argument"), { kind: "drop", rot: 6, beat: "the cracked phone (calculator) appears", txt: "49 + 42 = ?" });
  K.tick((t) => { const c = document.querySelectorAll(".s2,.s3"); c.forEach((e, i) => (e.style.opacity = t >= T(i ? "lose an argument" : "discover where") ? 1 : .0)); });
  beat(T("discover where"), "agenda item 2"); beat(T("lose an argument"), "agenda item 3");
  s.shots([[S, 960, 540, 1], [T("this is you") - .2, 960, 520, 1], [T("your printer costs") - .1, 1040, 520, 1.04], [T("the second number") - .2, 1080, 520, 1],
    [T("by the end") - .2, 960, BY + 520, 1], [T("let us begin") - .1, 900, 540, 1.04]]);
  beat(T("let us begin"), "back to the set: YOU quietly pleased beside the trophy");
};
