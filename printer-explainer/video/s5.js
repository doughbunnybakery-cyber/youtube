// Scene 5 — The sound. The customer wants one form; the printer has been sitting; it whirs; no page.
SCENES[5] = function (K, s, CA, P) {
  const { T, A, beat } = s, S = s.start, U = UI(K, s, P);
  U.set(120, 90, 1680, 820);
  const cu = CA.customer({ ex: [[0, "neutral"], [T("it has things"), "squint"]] });
  U.node(cu, 340, 430, S, { kind: "pop", beat: "the customer holds one form", txt: "FORM" });
  A(`<div class="card" style="padding:16px 26px;font:800 36px Inter;transform:rotate(-6deg)">1 FORM</div>`, 620, 470, S + .2, { kind: "pop" });
  const pr = CA.printer({ w: 460, lcd: [[0, "ZZZ"], [T("it has things"), "CLEANING"], [T("it has things") + 1.4, "PLEASE WAIT"]], whir: [[T("it has things") - .2, s.end + 2.6]] });
  U.node(pr, 1050, 520, S, { kind: "drop" });
  A(`<svg width="200" height="120" style="overflow:visible"><path d="M0 0 L200 0 M0 0 L150 110 M0 0 L70 120 M30 0 Q50 40 0 60 M90 0 Q100 60 0 100" fill="none" stroke="#FFF4DF" stroke-opacity=".7" stroke-width="3"/></svg>`, 1050, 540, T("has been sitting"), { kind: "fade", until: T("it has things") });
  beat(T("has been sitting"), "dust and a cobweb on the printer (LCD: ZZZ)");
  beat(T("it has things"), "the printer whirs and shakes (LCD: CLEANING, PLEASE WAIT); no page emerges");
  U.text("lbl", "no page yet", 1180, 860, T("it has things") + 1, { kind: "fade" });
  s.shots([[S, 960, 540, 1], [T("it has things") - .1, 1180, 600, 1.12]]);
};
