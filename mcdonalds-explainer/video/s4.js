// Scene 4 — The name and the address. Finding a site; who pays for what; McDonald's doesn't have to own the land
// to charge rent: Location A (owns the property) vs Location B (leases it from another owner, sublets to the
// operator). Marked as two example arrangements, not every McDonald's. Ends on the teaser: rent can move with
// sales but can also have a floor.
SCENES[4] = function (K, C) {
  const s = C.scene(4, SX(4), 0), { T, A, E, arrow, loop, cam } = s, S = s.start;
  // ---- the site ----
  E(`<div style="width:2100px;height:150px;background:#3A4C6B;border-radius:10px;position:relative"><div style="position:absolute;left:0;right:0;top:68px;height:14px;background:repeating-linear-gradient(90deg,#F7E8C6 0 80px,transparent 80px 150px)"></div></div>`, -100, 820);
  A(`<div class="label" style="color:rgba(247,232,198,.75)">A BUSY STRETCH OF ROAD</div>`, 40, 1000, T("busy stretch"), { kind: "fade" });
  const lot = A(`<div style="width:900px;height:560px;border:8px dashed #FFC24B;border-radius:24px;box-sizing:border-box"></div>`, 300, 220, T("busy stretch") + .3, { kind: "pop" });
  K.sfx(T("busy stretch"), "pop", -17);
  [["✓ a place people can get to", "a place people"], ["✓ room for a kitchen", "room for a kitchen"], ["✓ room for cars to line up", "enough space"], ["✓ entrance not blocked", "blocking the entrance"]]
    .forEach(([txt, ph], i) => { A(`<div class="mlab" style="color:#F7E8C6;font-size:34px">${txt}</div>`, 1260, 260 + i * 80, T(ph), { kind: "left" }); K.sfx(T(ph), "tick", -17); });
  [0, 1, 2].forEach((i) => A(ART.car(200, ["#E0473F", "#5B8DEF", "#45C486"][i]), 380 + i * 230, 640, T("cars to line up") + i * .2, { kind: "fly", from: [-600, 0], dur: .5 }));
  K.sfx(T("cars to line up"), "whoosh", -19);
  A(`<div class="hand amber" style="font-size:60px">finding the spot ≠ selling burgers</div>`, 960, 100, T("finding the right spot"), { center: true });
  // ---- who does what ----
  const WY = 1500;
  A(`<div class="chip">CONVENTIONAL FRANCHISE</div>`, 960, WY - 140, T("in a conventional franchise"), { center: true, kind: "fade" });
  A(`<div class="paper" style="width:820px;height:520px;box-sizing:border-box;padding:34px 40px"><div class="label">McDONALD’S</div>
      <div style="font:900 64px/1.1 Fraunces,serif;color:#23262D;margin-top:20px">secures the site</div>
      <div class="mono" style="font-size:36px;margin-top:26px;white-space:normal">owns the property, or secures a long-term lease on it</div></div>`, 120, WY, T("generally owns"), { kind: "drop", rot: -2 });
  A(`<div class="paper" style="width:820px;height:520px;box-sizing:border-box;padding:34px 40px"><div class="label">FRANCHISEE</div>
      <div style="font:900 64px/1.1 Fraunces,serif;color:#23262D;margin-top:20px">outfits it &amp; runs it</div></div>`, 1000, WY, T("franchisee typically pays"), { kind: "drop", rot: 2 });
  K.sfx(T("generally owns"), "print", -16); K.sfx(T("franchisee typically pays"), "print", -16);
  [["kitchen equipment", "kitchen equipment"], ["signs", "signs"], ["seating", "seating"], ["décor", "décor"]].forEach(([w, ph], i) => {
    A(`<div class="mono" style="font-size:36px">• ${w}</div>`, 1040, WY + 180 + i * 55, T(ph), { kind: "left" }); K.sfx(T(ph), "tick", -18); });
  A(`<div class="mono" style="font-size:36px;font-weight:800;color:#1F8A57">• runs the business</div>`, 1040, WY + 410, T("runs the business"), { kind: "left" });
  // ---- the myth ----
  A(`<div class="paper" style="padding:22px 36px;font:700 56px/1.1 Caveat,cursive;color:#23262D;white-space:nowrap">“McDonald’s owns the land under its restaurants”</div>`, 960, WY + 650, T("here's the part"), { center: true, kind: "fly", from: [0, 120], dur: .45 });
  A(`<div class="stamp" style="font-size:54px;border-width:8px;padding:6px 22px 12px">doesn’t have to own the land to charge rent</div>`, 960, WY + 800, T("doesn't have to own"), { center: true, kind: "slam", rot: -2 });
  K.sfx(T("here's the part"), "whoosh", -18); K.sfx(T("doesn't have to own"), "stamp", -12); K.hit(T("doesn't have to own") + .05, 11);
  // ---- two locations ----
  const LY = 3000, AX = 80, BX2 = 1000;
  A(`<div class="hyp" style="font-size:36px">TWO EXAMPLE ARRANGEMENTS — NOT EVERY McDONALD’S</div>`, 960, LY - 200, T("picture two locations"), { center: true, kind: "slam", rot: -1 });
  K.sfx(T("picture two locations"), "stamp", -14);
  function site(x, label, at) {
    A(`<div class="label" style="color:#FFC24B;font-size:36px">${label}</div>`, x, LY - 90, at, { kind: "fade" });
    A(ART.land(560), x, LY + 300, at, { kind: "fade" });
    A(ART.building(400, { sign: "McDONALD'S" }), x + 80, LY + 70, at + .1, { kind: "pop" });
    A(ART.person(110, "#45C486", { apron: true }), x + 600, LY + 150, at + .3, { kind: "pop" });
    A(`<div class="who" style="font-size:24px">OPERATOR</div>`, x + 655, LY + 330, at + .3, { center: true, kind: "fade" });
    K.sfx(at, "pop", -16);
  }
  site(AX, "LOCATION A", T("at the first"));
  A(`<div class="who" style="background:#FFC24B">LAND: OWNED BY McDONALD’S</div>`, AX + 280, LY + 470, T("owns the property and"), { center: true, kind: "slam" });
  K.sfx(T("owns the property and"), "stamp", -15);
  arrow(AX + 640, LY + 120, AX + 480, LY + 60, T("leases it to the operator") + .2, { color: "#FF6A5C", bend: .2 });
  A(`<div class="mlab" style="color:#FF6A5C;font-size:28px">rent →<br>McDonald’s</div>`, AX + 620, LY - 10, T("leases it to the operator") + .4, { kind: "fade" });
  site(BX2, "LOCATION B", T("at the second"));
  A(ART.person(110, "#B7790B"), BX2 + 700, LY + 420, T("someone else owns"), { kind: "pop" });
  A(`<div class="who" style="font-size:24px;background:#FFC24B">LANDOWNER (someone else)</div>`, BX2 + 380, LY + 470, T("someone else owns") + .2, { center: true, kind: "slam" });
  K.sfx(T("someone else owns"), "stamp", -15);
  arrow(BX2 + 520, LY + 300, BX2 + 690, LY + 470, T("from that owner") - .2, { color: "#F7E8C6" });
  A(`<div class="mlab" style="color:#F7E8C6;font-size:30px">McDonald’s pays rent to the owner</div>`, BX2 + 20, LY + 580, T("paying rent on a site"), { kind: "fade" });
  arrow(BX2 + 640, LY + 120, BX2 + 480, LY + 60, T("charges the franchisee rent"), { color: "#FF6A5C", bend: .2 });
  A(`<div class="mlab" style="color:#FF6A5C;font-size:28px">rent →<br>McDonald’s<br>(separate agreement)</div>`, BX2 + 620, LY - 10, T("charges the franchisee rent") + .2, { kind: "fade" });
  K.sfx(T("charges the franchisee rent"), "coin", -15); K.sfx(T("paying rent on a site"), "coin", -16); K.sfx(T("earning rent"), "coin", -14);
  A(`<div class="hand" style="font-size:56px">pays rent <span class="amber">and</span> earns rent at the same time</div>`, BX2 + 380, LY + 680, T("earning rent"), { center: true });
  // identical from the lot, different on paper
  A(`<div class="hand amber" style="font-size:60px">same from the parking lot…</div>`, 960, LY - 330, T("from the parking lot"), { center: true, until: T("on paper") });
  A(`<div class="paper" style="padding:12px 22px;font:800 30px 'JetBrains Mono',monospace;white-space:nowrap">on paper: money invested in property it owns</div>`, AX + 300, LY + 780, T("money invested"), { center: true, kind: "drop" });
  A(`<div class="paper" style="padding:12px 22px;font:800 30px 'JetBrains Mono',monospace;white-space:nowrap">on paper: a lease obligation to someone else</div>`, BX2 + 380, LY + 780, T("lease obligation"), { center: true, kind: "drop" });
  K.sfx(T("money invested"), "print", -16); K.sfx(T("lease obligation"), "print", -16);
  A(`<div class="tag yes" style="font-size:60px">both: McDonald’s secured the location</div>`, 960, LY + 900, T("secured the location"), { center: true, kind: "slam" });
  K.sfx(T("secured the location"), "stamp", -13); K.hit(T("secured the location") + .05, 9);
  // ---- teaser: a rent line that moves with sales, with a floor ----
  const TY = 4500;
  A(`<div class="big" style="font-size:90px">the most interesting clause</div>`, 960, TY - 60, T("most interesting clause"), { center: true, kind: "pop" });
  const ch = A(`<svg width="1300" height="440" viewBox="0 0 1300 440" style="overflow:visible"><line x1="0" y1="400" x2="1300" y2="400" stroke="#F7E8C6" stroke-width="4" opacity=".5"/>
      <path class="ln" d="M0 260 L180 170 L360 210 L540 110 L720 220 L860 330 L1000 330 L1140 240 L1300 150" fill="none" stroke="#FF6A5C" stroke-width="10" stroke-linejoin="round"/>
      <line class="fl" x1="0" y1="300" x2="1300" y2="300" stroke="#FFC24B" stroke-width="6" stroke-dasharray="22 14"/></svg>`, 310, TY + 110, T("move with sales") - .2, { kind: "fade" });
  K.draw(ch.querySelector(".ln"), T("move with sales"), 1.0);
  const fl = ch.querySelector(".fl"); K.tick((t) => { fl.style.opacity = t > T("have a floor") ? 1 : 0; });
  A(`<div class="mlab" style="color:#FF6A5C">rent moves with sales</div>`, 330, TY + 590, T("move with sales") + .3, { kind: "fade" });
  A(`<div class="mlab" style="color:#FFC24B">… but a floor</div>`, 1180, TY + 590, T("have a floor"), { kind: "fade" });
  K.sfx(T("move with sales"), "rise", -20); K.sfx(T("have a floor"), "stamp", -14); K.hit(T("have a floor") + .05, 9);
  cam([[S, 950, 520, .98], [T("finding the right spot") - .4, 950, 500, .95],
       [T("in a conventional franchise") - .4, 960, WY + 220, .98], [T("here's the part") - .3, 960, WY + 450, .92], [T("picture two locations") - .6, 960, WY + 500, .9],
       [T("picture two locations") + .3, 960, LY + 220, .95], [T("from the parking lot") - .4, 960, LY + 220, .9], [T("in both cases") - .4, 960, LY + 400, .86],
       [T("most interesting clause") - .4, 960, TY + 260, .98], [s.end + .1, 960, TY + 270, 1.0]]);
  K.beats([S, T("in a conventional franchise"), T("picture two locations"), T("most interesting clause")]);
  [T("in a conventional franchise") - .6, T("picture two locations") - .1, T("most interesting clause") - .6].forEach((t) => K.sfx(t, "whoosh", -20));
};
