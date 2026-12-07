// Scene 7 — What happens after twenty years? A 20-year timeline; the term ends; McDonald's keeps control of the
// property; the three outcomes (renew with the same operator / bring in a different operator / close the
// restaurant); same address, new operator; the flip side (name only, no site); and the distinction that not every
// McDonald's is on this deal.
SCENES[7] = function (K, C) {
  const s = C.scene(7, SX(7), 0), { T, A, E, arrow, loop, cam } = s, S = s.start;
  // ---- twenty years ----
  E(ART.building(560), 680, 60);
  A(`<div class="label" style="color:rgba(247,232,198,.75)">ILLUSTRATION</div>`, 60, 1000, S, { kind: "fade" });
  const line = A(`<svg width="1600" height="140" style="overflow:visible"><line x1="0" y1="40" x2="1600" y2="40" stroke="#F7E8C6" stroke-width="8" stroke-linecap="round"/>
      ${Array.from({ length: 21 }, (_, i) => `<line x1="${i * 80}" y1="${i % 5 ? 28 : 16}" x2="${i * 80}" y2="${i % 5 ? 52 : 64}" stroke="#F7E8C6" stroke-width="5"/>`).join("")}
      ${[0, 5, 10, 15, 20].map((y) => `<text x="${y * 80}" y="110" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="34" fill="#F7E8C6">YR ${y}</text>`).join("")}</svg>`, 160, 560, S, { kind: "fade" });
  const op = A(ART.person(120, "#45C486", { apron: true }), 100, 360, S + .2, { kind: "pop" });
  K.tick((t) => { op.firstElementChild.style.transform = `translateX(${K.io((t - S - .4) / (T("twenty years") + 1.2 - S)) * 1600}px)`; });
  A(`<div class="big" style="font-size:110px">20 years</div>`, 960, 760, T("twenty years"), { center: true, kind: "pop" }); K.sfx(T("twenty years"), "pop", -15);
  [["know the turnoff", "the turnoff"], ["know which lane", "which lane"], ["regulars since they were kids", "since they were kids"]]
    .forEach(([txt, ph], i) => { A(`<div class="hand amber" style="font-size:52px">✓ ${txt}</div>`, 1300, 120 + i * 90, T(ph), { kind: "left" }); K.sfx(T(ph), "tick", -17); });
  A(`<div class="stamp" style="font-size:64px;border-width:9px;padding:6px 24px 12px">TERM ENDS</div>`, 1520, 440, T("franchise term ends"), { kind: "slam", rot: 6 });
  K.sfx(T("franchise term ends"), "stamp", -12); K.hit(T("franchise term ends") + .05, 12);
  A(`<div class="hand" style="font-size:60px">what happens to the restaurant?</div>`, 960, 900, T("what happens to the restaurant"), { center: true });
  // ---- three outcomes ----
  const OY = 1500;
  A(`<div class="chip">CONVENTIONAL ARRANGEMENT · PER McDONALD’S ANNUAL REPORT</div>`, 960, OY - 160, T("conventional arrangement"), { center: true, kind: "fade" });
  A(`<div class="tag yes" style="font-size:56px">McDonald’s keeps control of the property</div>`, 960, OY - 60, T("keeps control"), { center: true, kind: "slam", rot: -1 });
  K.sfx(T("keeps control"), "stamp", -13);
  A(`<div class="mlab" style="color:#F7E8C6;font-size:30px">at the end of the 20-year term, it can…</div>`, 960, OY + 100, T("twenty-year term"), { center: true, kind: "fade" });
  [["1", "Renew", "a new agreement with the same operator", "same operator"], ["2", "New operator", "bring in a different one", "bring in a different"], ["3", "Close", "close the restaurant", "close the restaurant"]]
    .forEach(([n, t, d, ph], i) => { A(`<div class="opt" style="height:380px"><div class="n">${n}</div><div class="t">${t}</div><div class="d" style="white-space:normal;font-size:34px;line-height:1.3">${d}</div></div>`, 150 + i * 560, OY + 190, T(ph), { kind: "drop", rot: [-2, 1, 2][i] });
      K.sfx(T(ph), "print", -14); });
  K.hit(T("close the restaurant") + .2, 8);
  // ---- same address, new operator ----
  const SY = 2700;
  E(ART.building(620), 650, SY);
  const o1 = A(ART.person(130, "#45C486", { apron: true }), 420, SY + 180, T("if the site still"), { kind: "pop", until: T("puts another operator") });
  A(ART.person(130, "#5B8DEF", { apron: true }), 1330, SY + 180, T("puts another operator") + .2, { kind: "fly", from: [500, 0], dur: .5 });
  A(`<div class="who">NEW OPERATOR</div>`, 1395, SY + 390, T("puts another operator") + .4, { center: true, kind: "fade" });
  A(`<div class="hand amber" style="font-size:58px">who runs it can change · where it is doesn’t have to</div>`, 960, OY + 640, T("change in where"), { center: true });
  A(`<div class="paper" style="padding:12px 24px;font:800 34px 'JetBrains Mono',monospace;white-space:nowrap">SAME ADDRESS · SAME DRIVE-THRU</div>`, 960, SY + 470, T("same drive-thru"), { center: true, kind: "drop" });
  K.sfx(T("puts another operator"), "whoosh", -17); K.sfx(T("same drive-thru"), "print", -15);
  // ---- flip it: name only ----
  const FY = 3900;
  A(`<div class="big" style="font-size:90px">now flip it: <span class="amber">name only</span></div>`, 960, FY - 160, T("now flip"), { center: true, kind: "pop" });
  A(ART.building(560, { roof: "#7B7F88" }), 120, FY, T("licensed the name"), { kind: "pop" });
  A(`<div class="who" style="background:#FF6A5C">NO CONTROL OF THE PROPERTY</div>`, 400, FY + 420, T("no control of the property"), { center: true, kind: "slam" });
  K.sfx(T("licensed the name"), "pop", -16); K.sfx(T("no control of the property"), "stamp", -13);
  A(`<div class="xline" style="font-size:58px">✗ new operator ≠ the right to this address</div>`, 860, FY + 60, T("wouldn't by itself"), { kind: "left" });
  K.sfx(T("wouldn't by itself"), "buzz", -19);
  A(`<div class="mlab" style="color:#F7E8C6;font-size:34px">→ secure the site separately</div>`, 900, FY + 200, T("secure the site separately"), { kind: "left" });
  A(`<div class="mlab" style="color:#F7E8C6;font-size:34px">→ or find another one</div>`, 900, FY + 270, T("find another one"), { kind: "left" });
  K.sfx(T("secure the site separately"), "tick", -17); K.sfx(T("find another one"), "tick", -17);
  // ---- what it buys ----
  const BY = 5000;
  A(`<div class="paper" style="width:1500px;box-sizing:border-box;padding:34px 46px"><div class="label">WHAT THE PROPERTY ARRANGEMENT BUYS McDONALD’S BEYOND RENT</div>
      <div style="font:900 72px/1.1 Fraunces,serif;color:#23262D;margin-top:16px">the option to keep a location — even when it doesn’t keep the operator</div></div>`, 210, BY, T("buys mcdonald's beyond rent"), { kind: "drop" });
  K.sfx(T("buys mcdonald's beyond rent"), "print", -14); K.hit(T("option to keep") + .1, 8);
  A(`<div class="hand amber" style="font-size:58px">…or decide not to keep a restaurant there at all</div>`, 960, BY + 400, T("no longer makes sense"), { center: true });
  // ---- not every McDonald's ----
  const DY = 6000;
  A(`<div class="stamp" style="font-size:72px;border-width:10px;padding:8px 30px 14px">NOT EVERY McDONALD’S IS ON THIS DEAL</div>`, 960, DY - 120, T("not every mcdonald's"), { center: true, kind: "slam", rot: -2 });
  K.sfx(T("not every mcdonald's"), "stamp", -12); K.hit(T("not every mcdonald's") + .05, 11);
  [["Company-operated stores", "company-operated stores", "#F7E8C6"], ["Other franchise &amp; licensing arrangements", "other kinds of franchise", "#F7E8C6"], ["Conventional franchise (this video)", "conventional franchise model", "#FFC24B"]]
    .forEach(([t, ph, c], i) => { A(`<div class="opt" style="height:300px;background:${c}"><div class="t" style="font-size:46px">${t}</div></div>`, 150 + i * 560, DY + 120, T(ph), { kind: "drop", rot: [-1, 1, -1][i] }); K.sfx(T(ph), "print", -15); });
  A(`<div class="mlab" style="color:#F7E8C6;font-size:32px">the lease-and-license setup = the conventional franchise model, not every McDonald’s worldwide</div>`, 960, DY + 500, T("every mcdonald's worldwide") - .4, { center: true, kind: "fade" });
  cam([[S, 960, 500, 1.0], [T("franchise term ends") - .4, 960, 520, .98],
       [T("conventional arrangement") - .4, 960, OY + 220, .95], [T("close the restaurant") + 1.5, 960, OY + 240, .95],
       [T("change in who runs") - .4, 960, OY + 300, .92], [T("if the site still") - .3, 960, SY + 220, 1.0], [T("now flip") - .4, 960, FY + 140, .98],
       [T("buys mcdonald's beyond rent") - .4, 960, BY + 220, 1.0], [T("one important distinction") - .2, 960, DY + 200, .98], [s.end + .1, 960, DY + 220, 1.0]]);
  K.beats([S, T("conventional arrangement"), T("now flip"), T("one important distinction")]);
  [T("conventional arrangement") - .6, T("if the site still") - .5, T("now flip") - .6, T("buys mcdonald's beyond rent") - .6, T("one important distinction") - .4].forEach((t) => K.sfx(t, "whoosh", -20));
};
