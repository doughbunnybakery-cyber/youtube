// Scene 1 — Hook: the second bill. Drive-thru order + receipt; the second bill goes to the FRANCHISE OPERATOR
// (not the customer); it's for rent, collected by McDonald's itself; "$10.4B in franchise rent revenue | FY2025"
// (never labelled profit); rent > royalties; the question: why control the address too?
SCENES[1] = function (K, C) {
  const s = C.scene(1, SX(1), 0), { T, A, E, arrow, cam } = s, S = s.start;
  // ---- the drive-thru ----
  E(ART.building(860), 250, 230);
  A(`<div class="label" style="color:rgba(247,232,198,.75)">ILLUSTRATION</div>`, 60, 980, S, { kind: "fade", until: T("another bill") });
  A(ART.car(360), 1040, 610, S + .1, { kind: "fly", from: [-1200, 0], dur: 1.1 });
  K.sfx(S + .1, "whoosh", -20);
  A(ART.burger(190), 1400, 330, T("burger"), { kind: "pop" }); K.sfx(T("burger"), "pop", -15);
  A(ART.doc("YOUR RECEIPT", ["1 × BURGER", "PAID ✓"], { w: 380 }), 1440, 40, T("receipt") - .1, { kind: "drop", rot: 4 });
  K.sfx(T("receipt"), "print", -15);
  // ---- the second bill: it goes to the operator, not the customer ----
  const BX = 2300;
  A(`<div class="hand amber" style="font-size:80px">bill #2</div>`, BX + 40, 40, T("another bill"), { kind: "pop" });
  A(ART.doc("BILL #2", ["TO: <b>FRANCHISE OPERATOR</b>", "FOR: the restaurant"], { w: 520 }), BX, 170, T("another bill") + .15, { kind: "fly", from: [-700, 80], rot: -10, dur: .6 });
  K.sfx(T("another bill"), "whoosh", -18); K.sfx(T("another bill") + .6, "print", -15);
  A(`<div class="xline">✗ not on the customer's receipt</div>`, BX - 20, 560, T("you don't see it"), { kind: "left" });
  K.sfx(T("you don't see it"), "buzz", -20);
  A(ART.person(190, "#45C486", { apron: true }), BX + 830, 160, T("person who runs"), { kind: "pop" });
  A(`<div class="who">FRANCHISE OPERATOR</div>`, BX + 925, 470, T("person who runs") + .2, { center: true, kind: "pop" });
  A(`<div class="hand" style="font-size:56px">the person who runs it gets this bill</div>`, BX + 560, 690, T("runs the mcdonald's does") + .6, { center: true });
  A(`<div class="stamp" style="font-size:110px;border-width:12px;padding:8px 36px 18px">RENT</div>`, BX + 90, 300, T("for rent"), { kind: "slam", rot: -8 });
  K.sfx(T("for rent"), "stamp", -11); K.hit(T("for rent") + .05, 13);
  // ---- who collects it ----
  const MY = 1400, OX = BX + 60, MX = BX + 1260;
  A(`<div class="chip">CONVENTIONAL FRANCHISE</div>`, BX + 700, MY - 180, T("conventional"), { center: true, kind: "fade" });
  A(ART.person(170, "#45C486", { apron: true }), OX, MY - 40, T("conventional") + .1, { kind: "pop" });
  A(`<div class="who">OPERATOR</div>`, OX + 85, MY + 230, T("conventional") + .2, { center: true, kind: "fade" });
  A(`<div class="node" style="width:440px"><small>THE COMPANY</small>McDonald’s<br>Corporation</div>`, MX, MY - 20, T("mcdonald's itself") - .2, { kind: "pop" });
  arrow(OX + 220, MY + 160, MX - 20, MY + 160, T("collecting that rent"), { color: "#FF6A5C", width: 9 });
  A(`<div class="mlab" style="color:#FF6A5C">RENT →</div>`, OX + 560, MY + 180, T("collecting that rent") + .3, { kind: "fade" });
  K.sfx(T("collecting that rent"), "swish", -18); K.sfx(T("mcdonald's itself"), "pop", -15);
  arrow(MX - 20, MY + 20, OX + 220, MY + 20, T("permission"), { color: "#F7E8C6", bend: .08 });
  A(`<div class="mlab" style="color:#F7E8C6">← permission to use the name</div>`, OX + 330, MY - 110, T("permission") + .2, { kind: "fade" });
  arrow(MX - 20, MY + 280, OX + 220, MY + 280, T("use the building"), { color: "#FFC24B", bend: -.08 });
  A(`<div class="mlab" style="color:#FFC24B">← use of the building</div>`, OX + 400, MY + 380, T("use the building") + .2, { kind: "fade" });
  K.sfx(T("permission"), "swish", -19); K.sfx(T("use the building"), "swish", -19);
  // ---- $10.4B: rent revenue, not profit ----
  const FX = BX + 700, FY = 2750;
  A(`<div class="chip" style="font-size:40px">FY2025</div>`, FX, FY - 330, T("in 2025"), { center: true, kind: "fade" });
  const big = A(`<div class="huge">$0.0B</div>`, FX, FY - 250, T("ten billion"), { center: true, kind: "pop" });
  K.count(big.firstElementChild, T("ten billion"), 1.0, 0, 10.4, (v) => `$${v.toFixed(1)}B`);
  A(`<div class="paper" style="padding:16px 30px;font:800 44px 'JetBrains Mono',monospace;white-space:nowrap">in franchise rent revenue | FY2025</div>`, FX, FY + 40, T("rent revenue"), { center: true, kind: "fly", from: [0, 80], dur: .4 });
  K.sfx(T("ten billion") - .05, "pop", -13); K.sfx(T("ten billion") + 1, "ding", -13); K.hit(T("ten billion") + .05, 12); K.sfx(T("rent revenue"), "print", -16);
  A(`<div class="stamp" style="font-size:64px;border-width:9px;padding:6px 24px 12px">REVENUE ≠ PROFIT</div>`, FX, FY + 150, T("from franchised restaurants"), { center: true, kind: "slam", rot: -3 });
  K.sfx(T("from franchised restaurants"), "stamp", -14);
  [["RENT", 10.442, "#FF6A5C", "$10.4B"], ["ROYALTIES", 6.018, "#F7E8C6", "$6.0B"]].forEach(([k, v, c, lab], i) => {
    const t = T("franchise royalties") - .3 + i * .45, y = FY + 300 + i * 140;
    const b = A(`<div class="bar" style="width:${v * 90}px;background:${c}"></div>`, FX - 640, y, t, { kind: "fade", dur: .15 });
    K.tick((tt) => { b.firstElementChild.style.transform = `scaleX(${K.out((tt - t) / .7)})`; });
    A(`<div class="blab"><small>${k}</small>${lab}</div>`, FX - 640 + v * 90 + 30, y + 12, t + .5, { kind: "fade" });
    K.sfx(t, "tick", -16);
  });
  A(`<div class="src">Source: McDonald’s Corporation FY2025 Form 10-K — Franchise Arrangements</div>`, FX, FY + 600, T("rent revenue") + .5, { center: true, kind: "fade" });
  // ---- the question ----
  const QY = 4050;
  A(`<div class="hand amber">here's the question…</div>`, FX, QY - 520, T("here's the question"), { center: true });
  K.sfx(T("here's the question"), "rise", -20);
  A(`<div class="tag yes" style="font-size:80px">✓ paid for the NAME</div>`, FX, QY - 330, T("already get paid"), { center: true, kind: "slam", rot: -2 });
  A(`<div class="tag no" style="font-size:80px">? the ADDRESS, too</div>`, FX, QY - 120, T("control the address"), { center: true, kind: "slam", rot: 2 });
  K.sfx(T("already get paid"), "stamp", -14); K.sfx(T("control the address"), "stamp", -12); K.hit(T("control the address") + .05, 12);
  A(`<div class="big" style="font-size:110px">Why control the address?</div>`, FX, QY + 110, T("control the address") + .5, { center: true, kind: "pop" });
  cam([[0, 800, 520, 1.15], [T("burger") - .3, 1080, 430, 1.12], [T("receipt") + .6, 1040, 420, 1.08],
       [T("another bill") - .2, 2800, 420, 1.3], [T("for rent") + .5, 2780, 400, 1.36],
       [T("conventional") - .3, 3180, MY + 110, 1.0], [T("use the building") + .4, 3180, MY + 120, 1.02],
       [T("in 2025") - .3, FX, FY - 40, 1.05], [T("franchise royalties") - .6, FX, FY + 120, .95], [T("so here's") - .4, FX, FY + 160, .96],
       [T("here's the question") + .1, FX, QY - 200, 1.12], [s.end + .1, FX, QY - 160, 1.16]]);
  K.beats([S, T("another bill"), T("in 2025"), T("here's the question")]);
  [T("conventional") - .5, T("in 2025") - .5, T("here's the question") - .5].forEach((t) => K.sfx(t, "whoosh", -20));
};
