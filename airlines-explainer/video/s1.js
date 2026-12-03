// Scene 1 — The grocery trip that earns a flight. Checkout (eggs, coffee, card tap, miles notification),
// the question, then the $8.2B labelled as FY2025 compensation from American Express (not profit, not ticket sales).
// window.buildCheckout is reused by Scene 8 to come back to the same counter.
window.buildCheckout = function (K, s, c) {
  const { A, E } = s;
  const belt = E(`<div style="width:2300px;height:120px;border-radius:14px;background:repeating-linear-gradient(90deg,#141C2B 0 60px,#1A2436 60px 120px);box-shadow:inset 0 8px 18px rgba(0,0,0,.5)"></div>`, -200, 760);
  K.tick((t) => { belt.firstElementChild.style.backgroundPosition = `${Math.min(t, c.beltStop) * 90}px 0`; });
  E(`<div style="width:2300px;height:40px;background:#3A4C6B;border-radius:8px"></div>`, -200, 880);
  A(`<svg width="300" height="150" viewBox="0 0 260 130"><rect x="5" y="48" width="250" height="78" rx="12" fill="#C9B89A"/>
      ${[30, 80, 130, 180, 230].map((x) => `<ellipse cx="${x}" cy="44" rx="21" ry="27" fill="#FFF4DF" stroke="#D9CBB0" stroke-width="3"/>`).join("")}
      <rect x="5" y="62" width="250" height="64" rx="12" fill="#D8C7A8"/><text x="130" y="106" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="24" fill="#6B5A3E">EGGS</text></svg>`,
    260, 612, c.eggs, { kind: "fly", from: [-400, 0], dur: .5 });
  A(`<svg width="160" height="230" viewBox="0 0 150 210"><path d="M20 30 L130 30 L140 205 L10 205 Z" fill="#6B4A2E"/><rect x="20" y="8" width="110" height="28" rx="4" fill="#57391F"/>
      <rect x="32" y="92" width="86" height="62" rx="6" fill="#F7E8C6"/><text x="75" y="131" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="21" fill="#23262D">COFFEE</text></svg>`,
    640, 535, c.coffee, { kind: "fly", from: [-400, 0], dur: .5 });
  K.sfx(c.eggs, "whoosh", -21); K.sfx(c.eggs + .4, "pop", -18); K.sfx(c.coffee + .4, "pop", -18);
  // receipt from the till
  const r = A(`<div class="rcpt" style="width:480px;min-height:470px;padding:30px 38px">
      <div class="hd" style="text-align:center">GROCERY STORE</div><div style="border-top:3px dashed #D9D0BE;margin:18px 0 10px"></div>
      <div class="mono l1" style="font-size:38px;padding:8px 0">EGGS</div><div class="mono l2" style="font-size:38px;padding:8px 0">COFFEE</div>
      <div style="border-top:3px dashed #D9D0BE;margin:12px 0"></div><div class="mono l3" style="font-size:38px;font-weight:800">PAID · CARD ✓</div></div>`, 1340, 120, c.eggs - .3, { kind: "drop" });
  const [l1, l2, l3] = [".l1", ".l2", ".l3"].map((q) => r.querySelector(q));
  K.tick((t) => { l1.style.opacity = t > c.eggs + .3 ? 1 : 0; l2.style.opacity = t > c.coffee + .3 ? 1 : 0; l3.style.opacity = t > c.card + .6 ? 1 : 0; });
  K.sfx(c.eggs + .3, "print", -17); K.sfx(c.coffee + .3, "print", -17); K.sfx(c.card + .6, "print", -16);
  // card tap at the terminal
  E(`<div style="width:220px;height:330px;border-radius:26px;background:#2A3A55;box-shadow:0 18px 30px rgba(0,0,0,.4)"><div style="margin:26px;height:120px;border-radius:12px;background:#45C486;opacity:.85"></div>
      <div style="margin:0 26px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${"<i style='height:30px;border-radius:6px;background:#3F5274'></i>".repeat(9)}</div></div>`, 1000, 410);
  A(`<div style="width:340px;height:214px;border-radius:20px;background:linear-gradient(135deg,#F7E8C6,#E7C46A);box-shadow:0 18px 30px rgba(0,0,0,.45);position:relative">
      <div style="position:absolute;left:30px;top:70px;width:62px;height:46px;border-radius:8px;background:#B78F2F"></div>
      <div class="mono" style="position:absolute;left:30px;bottom:22px;font-size:26px;font-weight:800;letter-spacing:2px">AIRLINE CARD ✈</div></div>`,
    960, 330, c.card, { kind: "fly", from: [500, -260], rot: -14, dur: .55 });
  K.sfx(c.card, "whoosh", -19); K.sfx(c.card + .5, "ding", -15);
};

SCENES[1] = function (K, C) {
  const s = C.scene(1, 0, 0), { T, Te, A, E, arrow, loop, cam } = s, S = s.start;
  buildCheckout(K, s, { eggs: T("eggs"), coffee: T("coffee"), card: T("delta credit card"), beltStop: T("delta credit card") + .5 });
  A(`<div class="label" style="color:rgba(247,232,198,.75)">ILLUSTRATION</div>`, 60, 950, S, { kind: "fade" });
  // miles notification
  A(`<div style="width:380px;box-sizing:border-box;padding:22px 26px;border-radius:24px;background:#FFFDF7;box-shadow:0 18px 30px rgba(0,0,0,.4)">
      <div class="label">✈ REWARDS · NOW</div><div style="font:900 52px/1.05 Fraunces,serif;color:#1F8A57;margin-top:8px">+ miles earned</div>
      <div class="mono" style="font-size:30px;color:#7B7F88;margin-top:6px">toward a flight</div></div>`, 1390, -200, T("earned miles") - .1, { kind: "drop" });
  K.sfx(T("earned miles"), "sparkle", -16);
  // what didn't happen
  A(`<div class="hand red" style="font-size:66px">✗ no airport</div>`, 120, 60, T("go to the airport"), { kind: "left" });
  A(`<div class="hand red" style="font-size:66px">✗ no plane ticket</div>`, 120, 160, T("plane ticket"), { kind: "left" });
  K.sfx(T("go to the airport"), "buzz", -19); K.sfx(T("plane ticket"), "buzz", -19);
  loop(1320, 250, 520, 190, "#FFC24B", T("grocery store is"));
  A(`<div class="hand amber" style="font-size:66px">to the store: just eggs &amp; coffee</div>`, 1580, 640, T("just bought eggs"), { center: true });
  K.sfx(T("grocery store is"), "pop", -18);

  // ---- the question ----
  const QX = 2200;
  A(`<div class="big" style="font-size:130px">Who paid Delta</div>`, QX + 760, 280, T("who paid delta"), { center: true, kind: "pop", until: T("delta reported") - .4 });
  A(`<div class="big" style="font-size:130px">for the miles?</div>`, QX + 760, 420, T("for the miles") - .1, { center: true, kind: "pop", until: T("delta reported") - .4 });
  K.sfx(T("who paid delta"), "pop", -14);
  A(`<div class="tag yes" style="font-size:84px">American Express</div>`, QX + 760, 620, T("american express"), { center: true, kind: "slam", rot: -2, until: T("delta reported") - .4 });
  K.sfx(T("american express"), "stamp", -12); K.hit(T("american express") + .05, 10);
  A(`<div class="hand" style="font-size:66px">why would a card company <span class="amber">buy</span> miles?</div>`, QX + 760, 800, T("why a credit card"), { center: true, until: T("delta reported") - .4 });
  A(`<div class="hand" style="font-size:66px">why would an airline <span class="amber">sell</span> them before anyone books?</div>`, QX + 760, 900, T("why an airline"), { center: true, until: T("delta reported") - .4 });
  K.sfx(T("why a credit card"), "pop", -18); K.sfx(T("why an airline"), "pop", -18);

  // ---- $8.2B: compensation, not profit, not ticket sales ----
  const BY = 1500, BX = QX + 760;
  A(`<div class="chip" style="font-size:40px">FY2025</div>`, BX, BY - 210, T("delta reported") - .9, { center: true, kind: "fade" });
  const big = A(`<div class="huge" style="font-size:260px">$0.0B</div>`, BX - 40, BY - 120, T("eight point two"), { center: true, kind: "pop" });
  K.count(big.firstElementChild, T("eight point two"), 1.2, 0, 8.2, (v) => `$${v.toFixed(1)}B`);
  A(`<div class="paper" style="padding:16px 28px;font:800 40px 'JetBrains Mono',monospace;color:#23262D;white-space:nowrap">FY2025 compensation from American Express</div>`,
    BX, BY + 200, T("compensation from american express"), { center: true, kind: "fly", from: [0, 80], dur: .4 });
  A(`<div class="hand" style="font-size:60px">tied to the SkyMiles partnership</div>`, BX, BY + 300, T("skymiles") - .2, { center: true });
  A(`<div class="big green" style="font-size:62px;line-height:1.05">▲ up<br>approximately 11%</div>`, BX + 470, BY - 30, T("up about eleven"), { kind: "pop" });
  A(`<div class="src">Source: Delta Air Lines FY2025 Form 10-K and full-year results</div>`, BX, BY + 410, T("compensation from american express") + .4, { center: true, kind: "fade" });
  K.sfx(T("eight point two") - .05, "pop", -13); K.sfx(T("eight point two") + 1.2, "ding", -13); K.hit(T("eight point two") + .05, 10);
  K.sfx(T("compensation from american express"), "print", -16); K.sfx(T("up about eleven"), "coin", -15);
  A(`<div class="stamp" style="font-size:84px;border-width:10px;padding:10px 30px 18px">≠ PROFIT</div>`, BX - 1300, BY - 260, T("in profit") - .3, { kind: "slam", rot: -8 });
  A(`<div class="stamp" style="font-size:84px;border-width:10px;padding:10px 30px 18px">≠ TICKET SALES</div>`, BX - 1300, BY - 40, T("plane tickets") - .3, { kind: "slam", rot: 5 });
  K.sfx(T("in profit") - .3, "stamp", -12); K.sfx(T("plane tickets") - .3, "stamp", -12);
  A(`<div class="hand amber" style="font-size:62px">…even when your next trip is months away</div>`, BX, BY + 520, T("even when the"), { center: true });
  K.sfx(T("even when the"), "pop", -19);
  // two transactions, easy to confuse
  A(`<div class="rcpt" style="width:200px;height:240px;padding:20px"><div class="hd">RECEIPT</div><div class="big" style="color:#23262D;font-size:120px">1</div></div>`, BX + 700, BY + 260, T("two transactions"), { kind: "drop", rot: -6 });
  A(`<div class="rcpt" style="width:200px;height:240px;padding:20px"><div class="hd">RECEIPT</div><div class="big" style="color:#23262D;font-size:120px">2</div></div>`, BX + 940, BY + 280, T("two transactions") + .35, { kind: "drop", rot: 5 });
  K.sfx(T("two transactions"), "print", -16); K.sfx(T("two transactions") + .35, "print", -16);

  cam([[0, 960, 520, 1.12], [T("eggs") - .5, 800, 560, 1.15], [T("delta credit card") + .4, 1100, 460, 1.05],
       [T("earned miles") - .5, 1300, 300, 1.0], [T("go to the airport") - .3, 960, 400, .95], [T("just bought eggs") + 1, 960, 430, .95],
       [T("who paid delta") - .3, QX + 760, 560, 1.0], [T("why an airline") + 2, QX + 760, 600, 1.0],
       [T("delta reported") - .4, BX, BY - 60, 1.0], [T("up about eleven") + .3, BX + 150, BY - 60, .95],
       [T("in profit") - .7, BX - 140, BY + 20, .8], [T("follow the grocery") - .4, BX - 60, BY + 40, .78], [s.end + .1, BX + 80, BY + 60, .8]]);
  K.beats([S, T("who paid delta"), T("delta reported"), T("follow the grocery")]);
  [T("who paid delta") - .5, T("delta reported") - .6, T("in profit") - .8].forEach((t) => K.sfx(t, "whoosh", -20));
};
