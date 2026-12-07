// Scene 2 — Intro: who's on the other side of the counter? Callback to the airline video; identical-looking
// restaurants; company-operated vs franchisee (no ratio invented: "some" / "most"); the franchisee definition;
// brand vs operator; the two things an operator needs: permission + a place.
SCENES[2] = function (K, C) {
  const s = C.scene(2, SX(2), 0), { T, A, E, arrow, loop, cam } = s, S = s.start;
  // ---- last time / this time ----
  A(`<div class="label" style="color:rgba(247,232,198,.75)">LAST TIME</div>`, 120, 120, S, { kind: "fade" });
  A(ART.doc("GROCERY", ["EGGS", "COFFEE"], { w: 300 }), 120, 180, T("grocery purchase"), { kind: "drop", rot: -4 });
  arrow(470, 330, 760, 330, T("into a deal"), { color: "#FFC24B" });
  A(`<div class="node" style="font-size:46px"><small>A DEAL</small>airline ⇄ credit card company</div>`, 790, 250, T("airline"), { kind: "pop" });
  K.sfx(T("grocery purchase"), "print", -17); K.sfx(T("airline"), "pop", -16);
  A(`<div class="label" style="color:#FFC24B">THIS TIME</div>`, 120, 600, T("this time"), { kind: "fade" });
  A(ART.burger(220), 150, 660, T("burger order"), { kind: "pop" });
  arrow(470, 750, 760, 750, T("into a lease"), { color: "#FF6A5C" });
  A(ART.doc("LEASE", ["PROPERTY: the restaurant", "TENANT: the operator"], { w: 560 }), 790, 640, T("into a lease"), { kind: "drop", rot: 3 });
  K.sfx(T("burger order"), "pop", -15); K.sfx(T("into a lease"), "print", -15); K.hit(T("into a lease") + .1, 8);
  // ---- they all look alike ----
  const RY = 1500;
  [0, 1, 2].forEach((i) => { A(ART.building(560), 40 + i * 620, RY, T("one mcdonald's looks") + i * .25, { kind: "pop" }); K.sfx(T("one mcdonald's looks") + i * .25, "pop", -18); });
  A(`<div class="hand amber">same sign, same look</div>`, 960, RY - 130, T("same arches"), { center: true });
  A(`<div class="chip" style="font-size:44px">BIG MAC</div>`, 960, RY + 420, T("big mac"), { center: true, kind: "pop" }); K.sfx(T("big mac"), "ding", -16);
  [0, 1, 2].forEach((i) => A(`<div class="big amber" style="font-size:140px">?</div>`, 320 + i * 620, RY - 260, T("who runs") + i * .15, { center: true, kind: "pop", until: T("runs some") - .2 }));
  K.sfx(T("who runs"), "pop", -17);
  A(`<div class="who" style="background:#F7E8C6">RUN BY McDONALD’S CORPORATION</div>`, 320, RY + 400, T("runs some"), { center: true, kind: "slam" });
  K.sfx(T("runs some"), "stamp", -15);
  [1, 2].forEach((i) => A(`<div class="who" style="background:#45C486">RUN BY A FRANCHISEE</div>`, 320 + i * 620, RY + 400 + (i === 1 ? 70 : 0), T("franchisees") + (i - 1) * .2, { center: true, kind: "slam" }));
  K.sfx(T("franchisees"), "stamp", -14);
  A(`<div class="hand" style="font-size:54px">company runs <span class="amber">some</span> · franchisees run <span class="green">most</span></div>`, 960, RY + 580, T("franchisees") + .5, { center: true });
  A(`<div class="label" style="color:rgba(247,232,198,.7)">ILLUSTRATION · NOT THE ACTUAL MIX</div>`, 960, RY + 690, T("franchisees") + .5, { center: true, kind: "fade" });
  // ---- definition ----
  const DY = 2700;
  A(`<div class="rcpt" style="width:1300px;min-height:470px;box-sizing:border-box;padding:40px 54px"><div class="hd">DEFINITION</div><div class="ttl" style="font-size:90px">franchisee</div></div>`, 310, DY, T("a franchisee is"), { kind: "drop" });
  K.sfx(T("a franchisee is"), "print", -15);
  [["independent operator", "an independent operator"], ["gets the right to run a restaurant under the McDonald’s name", "gets the right"], ["subject to the terms of a franchise agreement", "subject to"]]
    .forEach(([txt, ph], i) => { A(`<div class="mono" style="font-size:42px;color:#23262D">• ${txt}</div>`, 370, DY + 220 + i * 70, T(ph), { kind: "left" }); K.sfx(T(ph), "tick", -17); });
  // ---- brand vs operator, and the two needs ----
  const NY = 3800;
  E(ART.building(760), 60, NY);
  loop(170, NY - 20, 560, 150, "#FFC24B", T("name above the door"));
  A(`<div class="hand amber">the BRAND</div>`, 860, NY - 40, T("tells you the brand"), { kind: "left" });
  A(`<div class="who">OPERATOR INSIDE: ?</div>`, 440, NY + 540, T("who's running"), { center: true, kind: "pop" });
  K.sfx(T("tells you the brand"), "pop", -17); K.sfx(T("who's running"), "pop", -17);
  A(`<div class="chip">CONVENTIONAL FRANCHISE · THE OPERATOR NEEDS</div>`, 1320, NY - 120, T("for a conventional"), { kind: "fade" });
  A(`<div class="opt" style="width:620px"><div class="n">①</div><div class="t">Permission</div><div class="d">to run a McDonald’s (the name)</div></div>`, 1320, NY, T("permission to run"), { kind: "slam", rot: -2 });
  A(`<div class="opt" style="width:620px"><div class="n">②</div><div class="t">A place</div><div class="d">to run it (the address)</div></div>`, 1320, NY + 360, T("a place to run"), { kind: "slam", rot: 2 });
  K.sfx(T("permission to run"), "stamp", -14); K.sfx(T("a place to run"), "stamp", -13); K.hit(T("a place to run") + .05, 10);
  A(`<div class="hand">first: your lunch →</div>`, 1320, NY + 720, T("let's start"), { kind: "left" });
  cam([[S, 760, 470, 1.15], [T("this time") - .3, 760, 520, 1.1],
       [T("one mcdonald's looks") - .4, 960, RY + 200, .98], [T("franchisees") + 1, 960, RY + 300, .95],
       [T("a franchisee is") - .3, 960, DY + 220, 1.15], [T("name above the door") - .4, 1000, NY + 260, .95], [s.end + .1, 1000, NY + 300, .96]]);
  K.beats([S, T("one mcdonald's looks"), T("a franchisee is"), T("name above the door")]);
  [T("one mcdonald's looks") - .6, T("a franchisee is") - .5, T("name above the door") - .6].forEach((t) => K.sfx(t, "whoosh", -20));
};
