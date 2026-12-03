// Scene 5 — Getting paid now isn't the same as earning it all now.
// Allocation (travel / Delta brand use / cardholder benefits, illustrative split), deferred revenue for the travel
// portion only, the "Partner pays -> Future travel obligation -> Passenger flies" calendar, cash ≠ revenue ≠ profit,
// and $8.2B as a mix of rewards, benefits and rights (some delivered later) — never "all deferred".
SCENES[5] = function (K, C) {
  const s = C.scene(5, 4400, 5200), { T, Te, A, E, arrow, loop, cam } = s, S = s.start;
  // ---- earn today, fly in six months ----
  const months = ["TODAY", "", "", "", "", "", "+6 MONTHS"];
  A(`<div style="width:1640px;height:6px;border-radius:3px;background:rgba(247,232,198,.45)"></div>`, 140, 380, S, { kind: "fade" });
  months.forEach((m, i) => A(`<div style="text-align:center;width:200px"><div style="width:6px;height:40px;margin:0 auto;background:rgba(247,232,198,.6)"></div>
      <div class="label" style="color:rgba(247,232,198,.85);margin-top:10px">${m}</div></div>`, 40 + i * 273, 363, S + i * .08, { kind: "fade" }));
  A(`<div class="paper" style="width:520px;box-sizing:border-box;padding:24px 30px;font:900 48px/1.12 Fraunces,serif"><div class="label">NOW</div>you earn miles · the partner bought them</div>`,
    40, 470, T("partner bought miles") - .3, { kind: "drop", rot: -1 });
  A(`<div class="paper" style="width:520px;box-sizing:border-box;padding:24px 30px;font:900 48px/1.12 Fraunces,serif"><div class="label">LATER</div>Delta has to provide the travel</div>`,
    1360, 470, T("later delta has"), { kind: "drop", rot: 1 });
  A(`<div class="hand amber" style="font-size:64px">two things, two different times</div>`, 960, 200, T("two things have"), { center: true });
  K.sfx(T("partner bought miles") - .3, "stamp", -17); K.sfx(T("later delta has"), "stamp", -17); K.sfx(T("two things have"), "pop", -18);

  // ---- allocation of the compensation ----
  const AY = 1450, segs = [["TRAVEL", "award travel (miles)", "#45C486", T("travel portion")],
    ["BRAND", "use of the Delta brand", "#FFC24B", T("delta brand")], ["BENEFITS", "e.g. baggage waivers, lounge access", "#8FB3FF", T("baggage waivers")]];
  A(`<div class="big" style="font-size:72px">Delta allocates the compensation across what it promises</div>`, 960, AY - 200, T("delta says it allocates"), { center: true, kind: "pop" });
  A(`<div class="src">Delta Air Lines FY2025 Form 10-K (revenue recognition)</div>`, 960, AY - 90, T("delta says it allocates") + .5, { center: true, kind: "fade" });
  K.sfx(T("delta says it allocates"), "pop", -16);
  segs.forEach(([h, sub, col, t], i) => {
    A(`<div style="width:530px;height:270px;box-sizing:border-box;padding:26px 30px;border-radius:16px;background:${col};color:#1F2B40">
        <div style="font:800 34px 'JetBrains Mono',monospace;letter-spacing:4px">${h}</div><div style="font:900 44px/1.1 Fraunces,serif;margin-top:14px;white-space:normal">${sub}</div></div>`,
      125 + i * 565, AY, t, { kind: "drop", rot: [-1, 1, -1][i] });
    K.sfx(t, "stamp", -16);
  });
  A(`<div class="mlab" style="color:rgba(247,232,198,.7)">equal boxes for illustration — not to scale</div>`, 960, AY + 300, T("travel portion") + .5, { center: true, kind: "fade" });
  A(`<div class="hand amber" style="font-size:64px">not all treated the same way</div>`, 960, AY + 380, T("doesn't treat all"), { center: true });
  K.sfx(T("doesn't treat all"), "pop", -18);

  // ---- deferred revenue: the travel portion only ----
  const DY = 2350;
  A(`<div style="width:700px;box-sizing:border-box;padding:30px 34px;border-radius:16px;background:#45C486;color:#0F2E1F">
      <div style="font:800 34px 'JetBrains Mono',monospace;letter-spacing:4px">TRAVEL PORTION →</div>
      <div style="font:900 66px/1.05 Fraunces,serif;margin-top:10px">deferred revenue</div></div>`, 140, DY, T("deferred revenue"), { kind: "fly", from: [0, -300], dur: .5 });
  A(`<div class="hand" style="font-size:60px">money tied to something not delivered yet</div>`, 490, DY + 250, T("in plain english"), { center: true });
  A(`<div style="width:700px;box-sizing:border-box;padding:30px 34px;border-radius:16px;background:#FFFDF7;color:#23262D">
      <div style="font:800 34px 'JetBrains Mono',monospace;letter-spacing:4px;color:#7B7F88">WHEN THE FLIGHT HAPPENS →</div>
      <div style="font:900 66px/1.05 Fraunces,serif;margin-top:10px">passenger revenue</div></div>`, 1080, DY, T("passenger revenue") - .3, { kind: "fly", from: [0, -300], dur: .5 });
  arrow(860, DY + 110, 1060, DY + 110, T("passenger revenue") - .5, { width: 8 });
  K.sfx(T("deferred revenue"), "whoosh", -18); K.sfx(T("in plain english"), "pop", -19); K.sfx(T("passenger revenue") - .3, "ding", -15);

  // ---- the calendar: partner pays -> future travel obligation -> passenger flies ----
  const CY = 3200;
  A(`<div class="big" style="font-size:80px">A simple calendar</div>`, 960, CY - 260, T("simple calendar"), { center: true, kind: "pop" });
  const step = (x, h, sub, col, at) => { A(`<div class="paper" style="width:500px;height:290px;box-sizing:border-box;padding:24px 26px;text-align:center">
        <div style="font:900 58px/1.05 Fraunces,serif;color:${col}">${h}</div><div class="mono" style="font-size:30px;color:#7B7F88;margin-top:16px;white-space:normal">${sub}</div></div>`, x, CY, at, { kind: "drop" });
    K.sfx(at, "stamp", -15); };
  step(80, "Partner pays", "cash comes in", "#1F8A57", T("partner pays"));
  step(710, "Future travel obligation", "flight not delivered yet", "#B7790B", T("between those dates"));
  step(1340, "Passenger flies", "travel portion recognized", "#23262D", T("passenger flies"));
  arrow(590, CY + 145, 700, CY + 145, T("between those dates") - .4, { width: 8 });
  arrow(1220, CY + 145, 1330, CY + 145, T("passenger flies") - .3, { width: 8 });
  A(`<div class="big" style="font-size:66px">cash received <span class="amber">≠</span> revenue recognized <span style="font-size:46px">(same period)</span></div>`,
    960, CY + 330, T("cash received"), { center: true, kind: "pop" });
  A(`<div class="mlab" style="color:rgba(247,232,198,.8);font-size:34px">only the travel portion waits for the flight</div>`, 960, CY + 450, T("cash received") + 1, { center: true, kind: "fade" });
  K.sfx(T("cash received"), "pop", -16);

  // ---- neither tells you the profit ----
  const PY = 4150;
  A(`<div class="big" style="font-size:80px">…and neither one is <span class="red">profit</span></div>`, 960, PY, T("neither one tells"), { center: true, kind: "pop" });
  const seat = (x, top, col, lab, at) => A(`<div style="width:700px;text-align:center"><svg width="190" height="220" viewBox="0 0 100 116">
        <rect x="18" y="4" width="64" height="70" rx="14" fill="${col}"/><rect x="8" y="64" width="84" height="26" rx="10" fill="${col}"/><rect x="20" y="90" width="10" height="24" fill="${col}"/><rect x="70" y="90" width="10" height="24" fill="${col}"/>
        <text x="50" y="46" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="16" fill="#1F2B40">${top}</text></svg>
        <div class="hand" style="font-size:58px;white-space:normal">${lab}</div></div>`, x, PY + 160, at, { kind: "drop" });
  seat(110, "AWARD", "#8FB3FF", "would otherwise have flown empty", T("otherwise have gone empty") - .6);
  seat(1110, "AWARD", "#FFC24B", "could have been sold for cash", T("sold for cash") - .4);
  A(`<div class="hand amber" style="font-size:62px">different trade-offs for the airline</div>`, 960, PY + 600, T("different trade-offs"), { center: true, until: T("so when you hear") - .3 });
  K.sfx(T("neither one tells"), "pop", -15); K.sfx(T("otherwise have gone empty") - .6, "pop", -17); K.sfx(T("sold for cash") - .4, "pop", -17);

  // ---- $8.2B = a mix, some delivered later ----
  const MY = 5150;
  A(`<div class="huge" style="font-size:220px">$8.2B</div>`, 960, MY - 120, T("eight point two"), { center: true, kind: "pop" });
  A(`<div class="paper" style="padding:12px 24px;font:800 34px 'JetBrains Mono',monospace;color:#23262D;white-space:nowrap">FY2025 compensation from American Express</div>`, 960, MY + 130, T("eight point two") + .4, { center: true, kind: "fade" });
  A(`<div class="hand red" style="font-size:62px">✗ a pile of cash with no strings attached</div>`, 960, MY + 230, T("pile of cash"), { center: true });
  [["rewards", "#45C486"], ["benefits", "#8FB3FF"], ["rights", "#FFC24B"]].forEach(([w, col], i) =>
    A(`<div class="tag" style="background:${col};color:#1F2B40;font-size:66px;padding:18px 36px 22px">${w}</div>`, 560 + i * 400, MY + 360, T("mix of rewards") + i * .45, { center: true, kind: "pop" }));
  A(`<div class="hand amber" style="font-size:62px">some of it Delta has to deliver later</div>`, 960, MY + 520, T("deliver later") - .6, { center: true });
  K.sfx(T("eight point two"), "pop", -14); K.sfx(T("pile of cash"), "buzz", -17);
  [0, 1, 2].forEach((i) => K.sfx(T("mix of rewards") + i * .45, "pop", -17));

  cam([[S - .3, 960, 420, 1.0], [T("that timing matters") - .4, 960, 1480, .92], [T("for the portion") - .4, 960, 2450, .98],
       [T("simple calendar") - .4, 960, 3330, .92], [T("neither one tells") - .4, 960, 4430, .95], [T("so when you hear") - .3, 960, 5310, .95], [s.end + .1, 960, 5310, 1.0]]);
  K.beats([S, T("that timing matters"), T("for the portion"), T("picture a simple"), T("and neither one"), T("so when you hear")]);
  [T("that timing matters") - .5, T("for the portion") - .5, T("simple calendar") - .5, T("neither one tells") - .5, T("so when you hear") - .4].forEach((t) => K.sfx(t, "whoosh", -20));
};
