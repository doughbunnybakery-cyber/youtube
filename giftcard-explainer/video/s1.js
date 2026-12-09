// Scene 1 — The offer: a $100 card for $80, the email ready to send, manager vs accountant, a 10-second clock that
// pauses for the deal (pay $80 today -> order $100 of food later; all numbers made up), then the cursor hits SEND.
SCENES[1] = function (K, C) {
  const s = C.scene(1, SX(1), 0), { T, Te, A, arrow, cam } = s, S = s.start, U = UI(K, s);
  // ---- zone A: the card and the email ----
  A(ART.card(560), 120, 240, S + .1, { kind: "drop", rot: -6 });
  K.sfx(S + .1, "swish", -16);
  A(ART.tag("$80", { w: 320 }), 420, 560, T("eighty bucks"), { kind: "slam", rot: 8 });
  K.sfx(T("eighty bucks"), "stamp", -14); K.hit(T("eighty bucks") + .05, 8);
  A(`<div class="hand amber" style="font-size:64px">your restaurant · tonight</div>`, 140, 150, T("your restaurant"), { kind: "fade" });
  const mail = `<div style="padding:30px 40px;font:700 30px 'JetBrains Mono',monospace;color:#5E687A">
      <div>TO: <b style="color:#23262D">everyone on the list</b></div><div style="margin-top:10px">SUBJECT: <b style="color:#23262D">$100 gift card — yours for $80</b></div>
      <div style="margin-top:24px;height:14px;width:80%;background:#E6DDCB;border-radius:7px"></div><div style="margin-top:14px;height:14px;width:64%;background:#E6DDCB;border-radius:7px"></div>
      <div style="margin-top:14px;height:14px;width:72%;background:#E6DDCB;border-radius:7px"></div>
      <div class="btn go sendb" style="position:absolute;right:40px;bottom:36px;font-size:48px">SEND</div></div>`;
  const lap = A(ART.laptop(980, mail), 860, 220, T("the offer is already"), { kind: "drop" });
  K.sfx(T("the offer is already"), "print", -16);
  A(`<div class="chip">DRAFT · READY</div>`, 1140, 150, T("the email is ready"), { kind: "pop" }); K.sfx(T("the email is ready"), "pop", -17);
  // ---- zone B: manager vs accountant, the clock, the two buttons ----
  const BY = 1300;
  A(ART.person(190, "#45C486", { apron: true }), 180, BY + 300, T("your manager"), { kind: "pop" });
  A(`<div class="label" style="color:#F7E8C6">MANAGER</div>`, 275, BY + 610, T("your manager"), { center: true, kind: "fade" });
  A(`<div class="bubble">“It’ll bring in customers!”</div>`, 90, BY + 150, T("bring in customers"), { kind: "pop" });
  A(ART.person(190, "#5B7DB8", { tie: "#E0473F" }), 1550, BY + 300, T("your accountant"), { kind: "pop" });
  A(`<div class="label" style="color:#F7E8C6">ACCOUNTANT</div>`, 1645, BY + 610, T("your accountant"), { center: true, kind: "fade" });
  A(`<div class="bubble">“…<u>which</u> customers?”</div>`, 1330, BY + 150, T("which customers"), { kind: "pop" });
  K.sfx(T("bring in customers"), "pop", -16); K.sfx(T("which customers"), "pop", -15);
  const t10 = T("ten seconds"), tP = T("before you pick");
  const clk = A(`<div style="text-align:center"><div class="huge amber" style="font-size:240px">10</div><div class="label" style="color:#F7E8C6">SECONDS TO DECIDE</div></div>`, 960, BY + 120, t10, { center: true, kind: "slam" });
  K.sfx(t10, "stamp", -14); K.hit(t10 + .05, 8);
  const num = clk.querySelector(".huge"), lab = clk.querySelector(".label");
  K.tick((t) => { const left = 10 - Math.floor(Math.max(0, Math.min(t, tP) - t10)); num.textContent = left;
    lab.textContent = t >= tP ? "⏸ PAUSED" : "SECONDS TO DECIDE"; });
  for (let i = 1; t10 + i < tP; i++) K.sfx(t10 + i, "tick", -20);
  A(`<div class="btn go">SEND IT?</div>`, 660, BY + 600, T("send it"), { center: true, kind: "slam", rot: -3 });
  A(`<div class="btn stop">SHUT IT DOWN?</div>`, 1260, BY + 600, T("shut it down"), { center: true, kind: "slam", rot: 3 });
  K.sfx(T("send it"), "stamp", -15); K.sfx(T("shut it down"), "stamp", -14);
  // ---- zone C: the deal ----
  const DY = 2600;
  U.ledger(560, DY, 800, 640, "THE DEAL", T("heres the deal"), { hyp: true });
  K.sfx(T("heres the deal"), "print", -15);
  U.row(620, DY + 170, 680, "customer pays you TODAY", "$80", T("eighty dollars today"));
  U.row(620, DY + 290, 680, "they can order LATER", "$100", T("a hundred dollars worth"), { style: "color:#E0473F" });
  A(`<div class="mono" style="font:700 30px 'JetBrains Mono',monospace;color:#5E687A">…worth of food</div>`, 620, DY + 400, T("worth of food"), { kind: "fade" });
  A(`<div class="hyp" style="transform:rotate(-4deg)">ALL NUMBERS MADE UP</div>`, 700, DY + 480, T("all the numbers"), { kind: "slam" });
  K.sfx(T("all the numbers"), "stamp", -14);
  A(`<div class="hand amber" style="font-size:92px">who’s buying?</div>`, 1420, DY + 260, T("whos buying"), { kind: "pop", rot: -4 });
  K.sfx(T("whos buying"), "pop", -15);
  // ---- back to the laptop: the click ----
  const tc = T("send and see");
  U.cursor(1560, 760, tc);
  const btn = lap.querySelector(".sendb");
  K.tick((t) => { btn.style.filter = t >= tc ? "brightness(1.25)" : ""; btn.textContent = t >= tc ? "SENT ✓" : "SEND"; });
  K.hit(tc + .05, 10);
  A(`<div class="hand" style="font-size:66px">…who walks in?</div>`, 1100, 870, T("who walks in"), { kind: "left" });
  U.shots([[S, 960, 540, 1.02], [T("the offer is already") - .3, 1300, 560, 1.05],
       [T("your manager") - .4, 960, BY + 400, 1.0], [T("heres the deal") - .5, 960, DY + 330, 1.1],
       [T("lets hit send") - .5, 1300, 560, 1.12], [s.end + .1, 1300, 600, 1.08]], s.end);
  K.beats([S, T("your manager"), T("heres the deal"), T("lets hit send")]);
  [T("your manager") - .6, T("heres the deal") - .6, T("lets hit send") - .6].forEach((t) => K.sfx(t, "whoosh", -20));
};
