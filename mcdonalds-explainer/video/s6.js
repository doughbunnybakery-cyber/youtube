// Scene 6 — The ten-billion-dollar line item. FY2025 revenues from franchised restaurants, exactly as reported:
// rent $10.442B, royalties $6.018B, initial fees $88M; total labelled "FY2025 revenue from franchised restaurants"
// ($16.548B = the sum of the three). 63% is labelled as rent's share of that category only. Rent is revenue,
// never profit. Source credit on screen.
SCENES[6] = function (K, C) {
  const s = C.scene(6, SX(6), 0), { T, A, E, arrow, loop, cam } = s, S = s.start;
  const SRC = `<div class="src" style="font-size:28px">Source: McDonald’s Corporation FY2025 Form 10-K — Franchise Arrangements</div>`;
  // ---- the annual report ----
  A(`<div class="hand amber">what does it all add up to?</div>`, 960, 60, S, { center: true, until: T("2025 annual report") + 2 });
  A(`<div class="rcpt" style="width:1500px;height:880px;box-sizing:border-box;padding:40px 60px"><div class="hd">McDONALD’S CORPORATION · FY2025 FORM 10-K</div>
      <div class="ttl">Revenues from franchised restaurants</div><div class="chip" style="display:inline-block;margin-top:14px">FY2025</div></div>`, 210, 180, T("2025 annual report"), { kind: "drop" });
  K.sfx(T("2025 annual report"), "print", -14);
  A(SRC, 960, 1100, T("2025 annual report") + .5, { center: true, kind: "fade" });
  const rows = [["Rent", 10.442, "$10.442B", "#E0473F", "rent about"], ["Royalties", 6.018, "$6.018B", "#B7790B", "royalties about"], ["Initial fees", .088, "$88M", "#7B7F88", "initial fees"]];
  rows.forEach(([k, v, lab, c, ph], i) => {
    const t = T(ph), y = 440 + i * 130;
    A(`<div style="font:800 40px 'JetBrains Mono',monospace;color:#23262D;white-space:nowrap">${k}</div>`, 270, y + 22, t, { kind: "left" });
    const b = A(`<div class="bar" style="height:84px;width:${Math.max(8, v * 64)}px;background:${c};box-shadow:none"></div>`, 600, y, t, { kind: "fade", dur: .1 });
    K.tick((tt) => { b.firstElementChild.style.transform = `scaleX(${K.out((tt - t) / .8)})`; });
    A(`<div style="font:900 64px/1 Fraunces,serif;color:#23262D;white-space:nowrap;font-variant-numeric:tabular-nums">${lab}</div>`, 600 + Math.max(8, v * 64) + 30, y + 10, t + .4, { kind: "pop" });
    K.sfx(t, "tick", -15); K.sfx(t + .4, i === 0 ? "ding" : "coin", -15);
  });
  K.hit(T("rent about") + .45, 10);
  // total
  A(`<div style="width:1380px;border-top:5px solid #23262D"></div>`, 270, 830, T("add those together"), { kind: "fade" });
  A(`<div style="font:900 70px/1 Fraunces,serif;color:#23262D;white-space:nowrap">$16.548B <span style="font:800 34px 'JetBrains Mono',monospace;color:#7B7F88">= FY2025 revenue from franchised restaurants</span></div>`,
    270, 860, T("sixteen and a half"), { kind: "pop" });
  K.sfx(T("sixteen and a half"), "ding", -13); K.hit(T("sixteen and a half") + .05, 9);
  // ---- 63% of that category ----
  const PY = 1500;
  const st = A(`<div style="width:1500px;height:120px;border-radius:16px;overflow:hidden;display:flex;box-shadow:0 16px 28px rgba(0,0,0,.4)">
      <div style="width:63.1%;background:#E0473F"></div><div style="width:36.4%;background:#B7790B"></div><div style="flex:1;background:#7B7F88"></div></div>`, 210, PY + 120, T("sixty-three percent") - .2, { kind: "fade" });
  A(`<div class="huge" style="font-size:200px">63%</div>`, 250, PY - 170, T("sixty-three percent"), { kind: "pop" });
  A(`<div class="mlab" style="color:#F7E8C6;font-size:34px">rent’s share of FY2025 revenue<br>from franchised restaurants</div>`, 820, PY - 110, T("sixty-three percent") + .3, { kind: "left" });
  A(`<div class="mlab" style="color:#E0473F;font-size:30px">RENT 63%</div>`, 230, PY + 270, T("sixty-three percent") + .3, { kind: "fade" });
  A(`<div class="mlab" style="color:#FFC24B;font-size:30px">ROYALTIES</div>`, 1180, PY + 270, T("sixty-three percent") + .4, { kind: "fade" });
  A(`<div class="mlab" style="color:#F7E8C6;font-size:30px">≈ 63¢ of every $1 in this franchise revenue category</div>`, 960, PY + 360, T("sixty-three cents"), { center: true, kind: "fade" });
  K.sfx(T("sixty-three percent"), "pop", -13); K.sfx(T("sixty-three cents"), "coin", -15);
  // ---- what it is not ----
  const NY = 2600;
  [["✗ not 63¢ of every dollar you spend on lunch", "that's not sixty-three"], ["✗ not 63% of all McDonald’s corporate revenue", "all mcdonald's corporate"], ["✗ not $10 billion of profit", "definitely not"]]
    .forEach(([txt, ph], i) => { A(`<div class="xline" style="font-size:72px">${txt}</div>`, 200, NY + i * 130, T(ph), { kind: "left" }); K.sfx(T(ph), "buzz", -20); });
  K.hit(T("definitely not") + .3, 9);
  A(`<div class="paper" style="width:1520px;box-sizing:border-box;padding:28px 40px;font:800 38px/1.3 'JetBrains Mono',monospace;color:#23262D">rent = <span style="color:#C8372C">revenue</span>, before the costs McDonald’s bears — including its own rent at leased sites</div>`,
    200, NY + 440, T("revenue before accounting"), { kind: "drop" });
  K.sfx(T("revenue before accounting"), "print", -15);
  // ---- rent beats royalty ----
  const BY = 3700;
  A(`<div class="hand amber">the biggest check: for the name?</div>`, 960, BY - 120, T("must be for the right"), { center: true });
  [["RENT", 10.442, "#E0473F", "$10.442B"], ["ROYALTIES", 6.018, "#B7790B", "$6.018B"]].forEach(([k, v, c, lab], i) => {
    const t = T("look at those three lines") + i * .4, y = BY + i * 150;
    const b = A(`<div class="bar" style="width:${v * 110}px;background:${c}"></div>`, 200, y, t, { kind: "fade", dur: .1 });
    K.tick((tt) => { b.firstElementChild.style.transform = `scaleX(${K.out((tt - t) / .7)})`; });
    A(`<div class="blab"><small>${k}</small>${lab}</div>`, 200 + v * 110 + 30, y + 14, t + .5, { kind: "fade" });
    K.sfx(t, "tick", -16);
  });
  const gx = 200 + 6.018 * 110, gw = (10.442 - 6.018) * 110;
  A(`<svg width="${gw}" height="80" style="overflow:visible"><path d="M4 70 L4 20 L${gw - 4} 20 L${gw - 4} 70" fill="none" stroke="#F7E8C6" stroke-width="6"/></svg>`, gx, BY + 150, T("bigger than the royalty line"), { kind: "fade" });
  A(`<div class="tag yes" style="font-size:56px">rent > royalties by more than $4B</div>`, gx + gw / 2, BY + 330, T("more than four billion"), { center: true, kind: "slam", rot: -2 });
  K.sfx(T("more than four billion"), "stamp", -12); K.hit(T("more than four billion") + .05, 11);
  A(`<div class="chip">FY2025</div>`, 200, BY - 80, T("look at those three lines"), { kind: "fade" });
  A(SRC, 960, BY + 520, T("look at those three lines") + .5, { center: true, kind: "fade" });
  // ---- skip ahead ----
  const EY = 4900;
  A(`<div class="hand" style="font-size:64px">one year of revenue ≠ the whole story</div>`, 960, EY - 140, T("only tells you"), { center: true });
  const tl = A(`<svg width="1500" height="120" style="overflow:visible"><line x1="0" y1="60" x2="1440" y2="60" stroke="#F7E8C6" stroke-width="8" stroke-linecap="round"/>
      <path d="M1420 30 L1470 60 L1420 90" fill="none" stroke="#F7E8C6" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`, 210, EY, T("skip ahead") - .2, { kind: "fade" });
  K.draw(tl.querySelector("line"), T("skip ahead") - .2, .9);
  A(`<div class="stamp" style="font-size:56px;border-width:8px;padding:6px 22px 12px">END OF THE FRANCHISE AGREEMENT</div>`, 960, EY + 190, T("end of the franchise agreement"), { center: true, kind: "slam", rot: 3 });
  K.sfx(T("skip ahead"), "whoosh", -17); K.sfx(T("end of the franchise agreement"), "stamp", -13);
  cam([[S, 960, 560, .98], [T("add those together") - .4, 960, 600, .98], [T("sixty-three percent") - .6, 960, PY + 120, .98],
       [T("that's not sixty-three") - .5, 960, NY + 300, .95], [T("look at those three lines") - .6, 960, BY + 200, .95],
       [T("only tells you") - .4, 960, EY + 60, .98], [s.end + .1, 960, EY + 80, 1.0]]);
  K.beats([S, T("rent about"), T("sixty-three percent"), T("that's not sixty-three"), T("look at those three lines")]);
  [T("sixty-three percent") - .8, T("that's not sixty-three") - .7, T("look at those three lines") - .8, T("only tells you") - .6].forEach((t) => K.sfx(t, "whoosh", -20));
};
