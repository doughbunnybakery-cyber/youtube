// Scene 4 — Why Delta wants to sell miles. Timing (a ticket waits for a trip; a card is there every day),
// two travelers comparing the same flight (labelled as one illustration, not all cardholders), not locked in,
// what each partner brings, and miles as rewards people can try to use.
SCENES[4] = function (K, C) {
  const s = C.scene(4, 8800, 5200), { T, Te, A, E, arrow, loop, cam } = s, S = s.start;
  // ---- timing ----
  A(`<div class="big" style="font-size:96px">For Delta, it starts with <span class="amber">timing</span></div>`, 960, 100, S, { center: true, kind: "pop" });
  K.sfx(S, "pop", -15);
  const line = (y, lab, at) => { A(`<div class="label" style="color:rgba(247,232,198,.85);font-size:34px">${lab}</div>`, 160, y - 70, at, { kind: "fade" });
    A(`<div style="width:1600px;height:6px;border-radius:3px;background:rgba(247,232,198,.4)"></div>`, 160, y, at, { kind: "fade" }); };
  line(420, "TICKET SALE", T("a ticket sale"));
  A(`<div style="width:44px;height:44px;border-radius:50%;background:#FFC24B;box-shadow:0 0 0 10px rgba(255,194,75,.25)"></div>`, 1250, 400, T("wanting to go"), { kind: "pop" });
  A(`<div class="hand amber" style="font-size:58px">starts when someone wants to go somewhere</div>`, 1270, 450, T("wanting to go") + .2, { center: true });
  K.sfx(T("wanting to go"), "ding", -16);
  line(700, "CARD PARTNERSHIP", T("a card partnership"));
  for (let i = 0; i < 24; i++) {
    A(`<div style="width:18px;height:42px;border-radius:5px;background:#45C486"></div>`, 190 + i * 66, 682, T("purchases every day") + i * .05, { kind: "pop" });
    if (i % 6 === 0) K.sfx(T("purchases every day") + i * .05, "tick", -21);
  }
  A(`<div class="hand green" style="font-size:58px">doesn't wait for that moment — purchases every day</div>`, 960, 750, T("purchases every day") + .4, { center: true });

  // ---- two travelers, same flight ----
  const PY = 1300;
  A(`<div class="chip" style="font-size:36px">ILLUSTRATION · ONE EXAMPLE, NOT ALL CARDHOLDERS</div>`, 960, PY - 150, T("two passengers") - .2, { center: true, kind: "fade" });
  const rows = ["Airline A", "Airline B", "Delta", "Airline C"];
  function panel(x, who, sub, at) {
    A(`<div class="paper" style="width:780px;height:720px;box-sizing:border-box;padding:30px 40px"><div class="label">${who}</div>
        <div style="font:900 50px/1.1 Fraunces,serif;margin-top:10px">${sub}</div></div>`, x, PY, at, { kind: "drop" });
    K.sfx(at, "print", -16);
  }
  panel(120, "TRAVELER 1", "no loyalty balance", T("one has no loyalty"));
  rows.forEach((r, i) => {
    A(`<div style="width:700px;box-sizing:border-box;display:flex;justify-content:space-between;padding:18px 24px;border-radius:12px;background:#F1EADB;font:800 40px 'JetBrains Mono',monospace;color:#23262D">${r}<span style="color:#1F8A57">✓ compare</span></div>`,
      160, PY + 200 + i * 112, T("happy to compare") + i * .25, { kind: "left" });
    K.sfx(T("happy to compare") + i * .25, "tick", -19);
  });
  panel(1020, "TRAVELER 2", "has been earning Delta miles", T("the other has been"));
  const order = [2, 0, 1, 3];
  order.forEach((r, i) => {
    const first = i === 0;
    A(`<div style="width:700px;box-sizing:border-box;display:flex;justify-content:space-between;padding:18px 24px;border-radius:12px;background:${first ? "#45C486" : "#F1EADB"};font:800 40px 'JetBrains Mono',monospace;color:#23262D;opacity:${first ? 1 : .55}">${rows[r]}<span>${first ? "① checks first" : ""}</span></div>`,
      1060, PY + 200 + i * 112, first ? T("checks delta first") : T("checks delta first") + .5 + i * .15, { kind: first ? "pop" : "left" });
  });
  A(`<div class="mlab" style="color:#7B7F88">maybe a card benefit they can use</div>`, 1060, PY + 650, T("card benefit"), { kind: "fade" });
  K.sfx(T("checks delta first"), "ding", -14);
  // not locked in
  A(`<div class="stamp" style="font-size:60px;border-width:8px;padding:8px 24px 14px;background:rgba(31,43,64,.85)">NOT LOCKED IN</div>`, 1410, PY + 760, T("isn't locked in"), { center: true, kind: "slam", rot: -3 });
  K.sfx(T("isn't locked in"), "stamp", -13);
  A(`<div class="hand" style="font-size:58px">wrong time or price → books somebody else</div>`, 1410, PY + 880, T("time or price"), { center: true });
  loop(1040, PY + 190, 740, 110, "#FFC24B", T("check before"));
  A(`<div class="hand amber" style="font-size:62px">Delta wants to be the airline they check first</div>`, 960, PY + 1000, T("check before"), { center: true, until: T("other direction") - .3 });
  A(`<div class="hand green" style="font-size:62px">miles can influence where they look next</div>`, 960, PY + 1090, T("they can influence"), { center: true, until: T("other direction") - .3 });
  K.sfx(T("time or price"), "pop", -19); K.sfx(T("check before"), "pop", -18); K.sfx(T("they can influence"), "sparkle", -19);

  // ---- what each partner brings ----
  const BY = 2700;
  A(`<div class="hand" style="font-size:66px">it works the other way too</div>`, 960, BY - 140, T("other direction"), { center: true });
  const box = (x, sm, big, at) => A(`<div class="node" style="min-width:420px;font-size:56px"><small>${sm}</small>${big}</div>`, x, BY, at, { kind: "pop" });
  box(160, "AIRLINE", "Delta", T("already flies delta"));
  box(1340, "CARD COMPANY", "American Express", T("american express doesn't"));
  K.sfx(T("already flies delta"), "pop", -17); K.sfx(T("american express doesn't"), "pop", -17);
  arrow(600, BY + 40, 1320, BY + 40, T("delta gives american"), { bend: .12, color: "#45C486", width: 8 });
  A(`<div class="hand green" style="font-size:56px">gives: a reward customers recognize</div>`, 960, BY - 60, T("delta gives american") + .4, { center: true });
  arrow(1320, BY + 170, 600, BY + 170, T("american express gives"), { bend: .12, color: "#FFC24B", width: 8 });
  A(`<div class="hand amber" style="font-size:56px">gives: a place in purchases that have nothing to do with flying</div>`, 960, BY + 290, T("american express gives") + .4, { center: true });
  K.sfx(T("delta gives american"), "whoosh", -19); K.sfx(T("american express gives"), "whoosh", -19);

  // ---- just numbers in an app? ----
  const NY = 3500;
  A(`<div style="width:340px;height:560px;border-radius:44px;background:#141C2B;box-shadow:0 22px 40px rgba(0,0,0,.5);padding:26px;box-sizing:border-box">
      <div style="height:100%;border-radius:28px;background:#FFFDF7;padding:34px 26px;box-sizing:border-box"><div class="label" style="font-size:26px;letter-spacing:1px">MILES</div>
      <div style="font:900 64px/1 Fraunces,serif;margin-top:20px;color:#23262D">• • • • •</div></div></div>`, 120, NY, T("numbers appear"), { kind: "drop" });
  A(`<div class="big" style="font-size:76px">just numbers in an app?</div>`, 1150, NY + 120, T("numbers appear") + .2, { center: true, kind: "pop" });
  A(`<div class="big green" style="font-size:76px">rewards people can try to use</div>`, 1150, NY + 300, T("those numbers represent"), { center: true, kind: "pop" });
  K.sfx(T("numbers appear"), "pop", -16); K.sfx(T("not quite"), "buzz", -18); K.sfx(T("those numbers represent"), "ding", -15);

  cam([[S - .3, 960, 460, .95], [T("one has no loyalty") - .5, 960, 1700, .9], [T("the other has been") - .3, 1300, 1700, .98],
       [T("isn't locked in") - .3, 960, 1860, .86], [T("other direction") - .4, 960, 2800, .95], [T("but is delta") - .3, 960, 3780, 1.0], [s.end + .1, 960, 3780, 1.04]]);
  K.beats([S, T("now imagine"), T("that second"), T("it also works"), T("but is delta")]);
  [T("one has no loyalty") - .6, T("isn't locked in") - .5, T("other direction") - .6, T("but is delta") - .5].forEach((t) => K.sfx(t, "whoosh", -20));
};
