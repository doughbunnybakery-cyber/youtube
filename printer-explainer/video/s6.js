// Scene 6 — Where the ink went (Short 02 = lines 1-3). Simplified printhead / page / maintenance illustration, the CR
// intermittent-use test result (a test result, not a rule), the warning, and finally the form feeds.
SCENES[6] = function (K, s, CA, P) {
  const { T, Te, A, L, beat } = s, S = s.start, U = UI(K, s, P);
  const R = (i) => i * L(1300, 2200), sh = (t, i, dx = 0, dy = 0, z = 1) => [t, L(960, 540) + dx, R(i) + L(540, 960) + dy, z];
  const ndiv = (h) => { const d = document.createElement("div"); d.innerHTML = h; return d.firstElementChild; };
  // row 0: the illustration
  U.chip("SOME INKJETS", L(160, 60), L(110, 380), S, { style: "background:#67E8BB", beat: "labels: SOME INKJETS · SIMPLIFIED ILLUSTRATION" });
  U.chip("SIMPLIFIED ILLUSTRATION", L(420, 330), L(110, 380), S + .15, {});
  const hd = P.headDiagram({ drops: T("tiny droplets"), clog: T("can clog"), clean: T("cleaning helps") });
  const box = document.createElement("div"); box.style.cssText = L("transform:scale(1.25);transform-origin:0 0", "transform:scale(.95);transform-origin:0 0"); box.appendChild(hd);
  U.node(box, L(90, 20), L(170, 430), S + .2, { kind: "fade", beat: "printhead diagram: ink -> printhead -> page", txt: "INK · PRINTHEAD · THE PAGE · MAINTENANCE" });
  U.ring(L(550, 360), L(250, 495), L(390, 280), L(180, 140), T("the printhead"), { until: T("tiny droplets") + .8 });
  beat(T("the printhead"), "ring around the printhead");
  beat(T("tiny droplets"), "tiny droplets fall onto the page");
  beat(T("can clog"), "one nozzle clogs (red X)"); K.sfx(T("can clog"), "buzz", -20);
  beat(T("cleaning helps"), "the maintenance (cleaning) path lights up and ink flows to it"); K.sfx(T("cleaning helps"), "rise", -22);
  // the loop
  U.card(`<div style="font:800 40px/1.3 Inter;white-space:normal;width:${L(440, 760)}px">ink, used to keep the printhead <span style="color:#7A63E0">ready</span> … for ink</div>`, L(1320, 60), L(250, 990), T("so the printer"), { kind: "pop", until: L(1e9, T("consumer reports") - .2), beat: "loop card: ink used to keep the printhead ready for ink" });
  U.chip("SOUNDS SENSIBLE", L(1320, 60), L(560, 1140), T("sounds sensible"), { style: "background:#67E8BB", until: L(1e9, T("consumer reports") - .2), beat: "chips: sounds sensible / feels expensive" });
  U.chip("FEELS EXPENSIVE", L(1320, 420), L(640, 1140), T("feels expensive"), { style: "background:#FFBC6B", until: L(1e9, T("consumer reports") - .2) });
  // row 1: the test
  const marks = Array.from({ length: 28 }, (_, i) => [2, 13, 24].includes(i));
  U.card(`<div class="lbl" style="color:#101C30;white-space:normal;line-height:1.3">CONSUMER REPORTS · INTERMITTENT-USE TEST</div><div style="font:700 ${L(30, 40)}px/1.3 Inter;margin-top:8px;white-space:normal;width:${L(640, 720)}px">print a little, then leave the printer alone</div>`, L(140, 60), R(1) + L(120, 390), T("consumer reports"), { beat: "test card: Consumer Reports intermittent-use test" });
  U.node(ndiv(`<div>${P.calendar(L(520, 760), "A MONTH OF LIGHT USE", marks)}</div>`), L(140, 60), R(1) + L(330, 630), T("print a little"), { kind: "drop", beat: "calendar: printing on only three days", until: L(1e9, T("many models") - .1) });
  const bars = [[.45, "MANY MODELS IN THE TEST: HALF OR LESS ON THE PAGE"]];
  U.node(ndiv(P.inkBar(L(980, 840), .45, bars[0][1])), L(780, 60), R(1) + L(330, 640), T("many models"), { kind: "left", beat: "ink bar with labelled parts: PAGE vs MAINTENANCE (half or less on the page)", txt: "HALF OR LESS ON THE PAGE", until: L(1e9, T("how much went") - .1) });
  U.text("lbl", "A TEST RESULT, NOT A RULE", L(780, 100), R(1) + L(480, 800), T("half or less") + .3, { kind: "fade", style: "color:#FFBC6B", until: L(1e9, T("how much went") - .1) });
  [[.32, "MODEL 1"], [.5, "MODEL 2"], [.7, "MODEL 3"]].forEach(([p, l], i) =>
    U.node(ndiv(P.inkBar(L(980, 840), p, l)), L(780, 60), R(1) + L(560 + i * 120, 640 + i * 150), T("how much went") + i * .3, { kind: "left" }));
  beat(T("how much went"), "three model bars with different PAGE / MAINTENANCE splits: it varied by model");
  // row 2: be careful
  U.card(`<div style="display:flex;align-items:center;gap:20px">${P.warn(70)}<span style="font:800 54px Inter">Be careful here.</span></div>`, L(560, 120), R(2) + L(110, 420), T("be careful here"), { kind: "pop", beat: "warning card" });
  U.card(`<div style="font:700 40px/1.25 Inter;white-space:normal;width:${L(560, 720)}px">“This ink did not print my page”</div>`, L(140, 60), R(2) + L(330, 600), T("this ink did not"), { kind: "left", beat: "two quotes with a not-equal sign" });
  U.text("t1", "≠", L(900, 470), R(2) + L(370, 760), T("is not the same"), { kind: "slam" });
  U.card(`<div style="font:700 40px/1.25 Inter;white-space:normal;width:${L(560, 720)}px">“This ink did nothing”</div>`, L(1110, 60), R(2) + L(330, 900), T("this ink did nothing"), { kind: "left" });
  U.stamp("CLEANING HAS A JOB", L(560, 90), R(2) + L(620, 1040), T("cleaning has a job"), { rot: -4, style: L("", "font-size:58px") });
  U.chip("YOU MAY STILL CARE WHAT IT COSTS", L(560, 60), R(2) + L(830, 330), T("you may still"), { style: "background:#FFBC6B", beat: "chip: you may still care what it costs" });
  // row 3: business timeline
  const TY = R(3) + L(260, 500);
  U.text("lbl", "FOR A BUSINESS", L(140, 60), R(3) + L(110, 400), T("for a business"), { kind: "fade", beat: "timeline: ink bought -> expected return" });
  A(`<div style="width:${L(1600, 900)}px;height:8px;background:rgba(255,244,223,.5);border-radius:4px"></div>`, L(160, 80), TY + 120, T("for a business"), { kind: "fade" });
  A(`<div class="chip">INK BOUGHT</div>`, L(160, 80), TY + 150, T("for a business"), { kind: "pop" });
  A(`<div class="chip" style="background:#22365C;color:#FFF4DF;box-shadow:inset 0 0 0 3px #FFF4DF">EXPECTED: RUNS OUT HERE</div>`, L(1180, 400), TY + L(40, 200), T("than a customer expected"), { kind: "pop" });
  A(`<div class="chip" style="background:#FFBC6B">ACTUALLY RAN OUT</div>`, L(640, 330), TY + L(40, -40), T("run out sooner"), { kind: "drop" });
  beat(T("run out sooner"), "marker: ran out sooner than expected");
  U.arrow(L(1300, 680), TY + L(110, 190), L(820, 480), TY + L(110, 40), T("returns for the second"), { bend: .3, color: "#67E8BB" });
  U.text("t3", "second sale: sooner", L(700, 80), TY + L(260, 330), T("returns for the second"), { kind: "pop", beat: "the second sale arrives sooner", style: "color:#67E8BB" });
  // row 4: the feature; the form finally feeds; receipt: Expected pages: ?
  U.set(120, R(4) + 90, 1680, 820);
  const pr = CA.printer({ w: 380, lcd: [[0, "PLEASE WAIT"], [T("you are tempted"), "PRINTING"]], whir: [[T("you are tempted") - .8, T("you are tempted") + 1.2]], feed: [[T("you are tempted"), "FORM"]] });
  U.node(pr, 160, R(4) + 520, S, { kind: "fade" });
  const cu = CA.customer({ ex: [[0, "squint"], [T("you are tempted") + 1, "neutral"]] });
  U.node(cu, 560, R(4) + 430, S, { kind: "fade" });
  beat(T("you are tempted"), "the printer finally feeds the form; a new receipt line: Expected pages: ?", "Expected pages: ?");
  K.sfx(T("you are tempted"), "print", -14);
  const you = CA.you({ ex: [[0, "confident"], [T("your boss gives"), "frozen_smile"]] });
  U.node(you, 1000, R(4) + 430, S, { kind: "fade" });
  U.sticky("FEATURE?", 1040, R(4) + 230, T("as a feature"), { rot: -5 });
  const boss = CA.boss({ ex: [[0, "neutral"], [T("your boss gives"), "flat"]], taps: [T("cake knife")] });
  U.node(boss, 1420, R(4) + 430, S, { kind: "fade" });
  beat(T("your boss gives"), "boss: the flat look; YOU frozen smile");
  s.shots([sh(S, 0), sh(T("consumer reports") - .2, 1), sh(T("be careful here") - .25, 2), sh(T("for a business") - .2, 3), sh(T("you are tempted") - .3, 4)]);
};
