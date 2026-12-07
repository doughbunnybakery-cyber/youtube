// Scene 8 — Outro: read the receipt again. Yes, it charges rent (conventional franchise: the right to run it + the
// place to run it); the drive-thru from the road; "a mile away?"; not "secretly a real estate company"; the burger
// business and the property deal work together; the two receipts; the scripted comment question and the
// subscribe line on the end card.
SCENES[8] = function (K, C) {
  const s = C.scene(8, SX(8), 0), { T, A, E, arrow, loop, cam } = s, S = s.start;
  // ---- yes ----
  A(`<div class="big" style="font-size:110px">Does McDonald’s charge rent?</div>`, 960, 200, S, { center: true, kind: "pop" });
  A(`<div class="stamp" style="font-size:150px">YES</div>`, 960, 360, T("yes"), { center: true, kind: "slam", rot: -6 });
  K.sfx(S, "pop", -15); K.sfx(T("yes"), "stamp", -10); K.hit(T("yes") + .05, 14);
  A(`<div class="chip">IN ITS CONVENTIONAL FRANCHISE MODEL</div>`, 960, 650, T("conventional franchise model"), { center: true, kind: "fade" });
  A(`<div class="tag yes" style="font-size:56px">the right to run it</div>`, 520, 780, T("right to run"), { center: true, kind: "pop" });
  A(`<div class="tag yes" style="font-size:56px;background:#FFC24B;color:#3A2A05">+ the place to run it</div>`, 1400, 780, T("lease them the place"), { center: true, kind: "pop" });
  K.sfx(T("right to run"), "pop", -15); K.sfx(T("lease them the place"), "pop", -15);
  // ---- look at the site ----
  const MY = 1500;
  E(`<div style="width:2000px;height:170px;background:#3A4C6B;border-radius:10px;position:relative"><div style="position:absolute;left:0;right:0;top:78px;height:14px;background:repeating-linear-gradient(90deg,#F7E8C6 0 80px,transparent 80px 150px)"></div></div>`, -40, MY + 700);
  A(`<div class="label" style="color:rgba(247,232,198,.75)">MAIN ROAD</div>`, 60, MY + 900, T("next time you pull up"), { kind: "fade" });
  const shop = A(ART.building(620), 700, MY + 40, T("next time you pull up"), { kind: "pop" });
  A(`<div class="hand amber" style="font-size:56px">look past the menu…</div>`, 960, MY - 120, T("look past the menu"), { center: true, until: T("moved a mile") });
  loop(560, MY + 560, 260, 150, "#FFC24B", T("where the entrance is"));
  A(`<div class="mlab" style="color:#FFC24B">entrance</div>`, 590, MY + 520, T("where the entrance is") + .2, { kind: "fade" });
  const path = A(`<svg width="900" height="400" style="overflow:visible"><path d="M0 330 C 120 300, 160 200, 240 160 C 360 100, 560 100, 640 0" fill="none" stroke="#45C486" stroke-width="10" stroke-dasharray="1" stroke-linecap="round"/></svg>`, 300, MY + 380, T("main road to the window") - .2, { kind: "fade", dur: .1 });
  K.draw(path.querySelector("path"), T("main road to the window"), 1.2);
  K.sfx(T("main road to the window"), "swish", -18);
  K.tick((t) => { const p = K.io((t - T("moved a mile")) / .9); shop.firstElementChild.style.transform = `translateX(${p * 1500}px) scale(${1 - .5 * p})`; });
  A(`<div class="big" style="font-size:90px">a mile away?</div>`, 960, MY - 120, T("moved a mile"), { center: true, kind: "pop" });
  A(`<div class="hand" style="font-size:60px">would you still go as often?</div>`, 960, MY + 10, T("would you still"), { center: true });
  K.sfx(T("moved a mile"), "whoosh", -15);
  // ---- not quite ----
  const NY = 2700;
  A(`<div class="paper" style="padding:22px 36px;font:700 60px/1.1 Caveat,cursive;color:#23262D;white-space:nowrap;position:relative">“McDonald’s is secretly a real estate company”
      <div style="position:absolute;left:20px;right:20px;top:50%;height:8px;background:#E0473F;border-radius:4px;transform:rotate(-2deg)"></div></div>`, 960, NY, T("secretly a real estate"), { center: true, kind: "drop" });
  A(`<div class="xline">doesn’t quite get it right</div>`, 960, NY + 170, T("doesn't quite"), { center: true, kind: "left" });
  K.sfx(T("secretly a real estate"), "print", -15); K.sfx(T("doesn't quite"), "buzz", -19);
  A(`<div class="hand amber" style="font-size:58px">the location is valuable because people come there for lunch</div>`, 960, NY + 320, T("location is valuable"), { center: true });
  A(`<div class="node" style="font-size:52px"><small>THE BURGER BUSINESS</small>${ART.burger(90)}</div>`, 330, NY + 480, T("burger business"), { kind: "pop" });
  A(`<div class="big" style="font-size:120px">+</div>`, 900, NY + 540, T("burger business") + .3, { kind: "pop" });
  A(`<div class="node" style="font-size:52px"><small>THE PROPERTY DEAL</small>${ART.doc("LEASE", [], { w: 160 }).replace("padding:28px 34px", "padding:10px 14px")}</div>`, 1090, NY + 480, T("property deal"), { kind: "pop" });
  A(`<div class="tag yes" style="font-size:56px">work together</div>`, 960, NY + 860, T("work together"), { center: true, kind: "slam", rot: -2 });
  K.sfx(T("burger business"), "pop", -15); K.sfx(T("property deal"), "pop", -15); K.sfx(T("work together"), "stamp", -13);
  // ---- two receipts ----
  const RY = 4000;
  A(ART.doc("YOUR RECEIPT", ["LUNCH", "PAID ✓"], { w: 600, fs: 40 }), 200, RY, T("you paid for lunch"), { kind: "drop", rot: -3 });
  A(ART.doc("THE FRANCHISEE’S BILL", ["THE RIGHT TO SELL IT (the name)", "AT THAT ADDRESS (the place)"], { w: 820, fs: 36 }), 900, RY, T("franchisee paid"), { kind: "drop", rot: 2 });
  K.sfx(T("you paid for lunch"), "print", -15); K.sfx(T("franchisee paid"), "print", -15); K.hit(T("at that address") + .1, 9);
  // ---- end card: the comment question + subscribe ----
  const EY = 5200;
  A(`<div class="big" style="font-size:80px;text-align:center;line-height:1.1">If you were opening a restaurant,<br>which would you rather have:</div>`, 960, EY - 260, T("if you were opening"), { center: true, kind: "pop" });
  A(`<div class="tag yes" style="font-size:50px">a name everyone recognizes</div>`, 450, EY + 30, T("a name everyone"), { center: true, kind: "slam", rot: -2 });
  A(`<div class="big amber" style="font-size:80px">or</div>`, 960, EY + 50, T("or the best spot") , { center: true, kind: "pop" });
  A(`<div class="tag no" style="font-size:50px;background:#FFC24B;color:#3A2A05">the best spot in town</div>`, 1480, EY + 30, T("best spot in town"), { center: true, kind: "slam", rot: 2 });
  K.sfx(T("a name everyone"), "stamp", -13); K.sfx(T("best spot in town"), "stamp", -13);
  A(`<div class="hand" style="font-size:64px">💬 tell me which one you’d pick — and why</div>`, 960, EY + 230, T("tell me which"), { center: true });
  K.sfx(T("tell me which"), "pop", -16);
  A(`<div style="font:800 40px 'JetBrains Mono',monospace;letter-spacing:8px;color:#F7E8C6;white-space:nowrap">THE BUSINESS RECEIPT</div>`, 960, EY + 420, T("this is the business"), { center: true, kind: "fade" });
  A(`<div style="font:900 64px/1 Fraunces,serif;color:#fff;background:#E0473F;padding:22px 56px 28px;border-radius:18px;white-space:nowrap;box-shadow:0 16px 30px rgba(0,0,0,.4)">Subscribe</div>`, 960, EY + 500, T("subscribe"), { center: true, kind: "slam" });
  A(`<div class="mlab" style="color:rgba(247,232,198,.8);font-size:30px">more stories about the deals you don’t see on the receipt</div>`, 960, EY + 660, T("subscribe") + .4, { center: true, kind: "fade" });
  K.sfx(T("subscribe"), "ding", -13); K.hit(T("subscribe") + .05, 8);
  cam([[S, 960, 520, 1.0], [T("next time you pull up") - .4, 960, MY + 400, .95], [T("moved a mile") + 1, 960, MY + 300, .95],
       [T("secretly a real estate") - .4, 960, NY + 380, .95], [T("you paid for lunch") - .4, 960, RY + 130, 1.25],
       [T("if you were opening") - .4, 960, EY + 190, .96], [TL.total, 960, EY + 200, .98]]);
  K.beats([S, T("next time you pull up"), T("secretly a real estate"), T("if you were opening")]);
  [T("next time you pull up") - .6, T("secretly a real estate") - .6, T("you paid for lunch") - .6, T("if you were opening") - .6].forEach((t) => K.sfx(t, "whoosh", -20));
};
