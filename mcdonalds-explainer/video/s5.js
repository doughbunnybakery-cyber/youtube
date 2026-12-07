// Scene 5 — What happens when the drive-thru gets busy? Apartment rent vs. percentage rent with a minimum.
// The rent example: header "Hypothetical terms — not McDonald's pricing"; two months side by side
// ($80,000 sales -> $8,000 rent; $40,000 sales -> $5,000 rent because the minimum applies), with the 10% rate and
// the $5,000 minimum visible on both cards for the whole example. Then: rent only; based on sales, not profit;
// a minimum is not a guarantee; McDonald's own lease at leased sites.
SCENES[5] = function (K, C) {
  const s = C.scene(5, SX(5), 0), { T, A, E, arrow, loop, cam } = s, S = s.start;
  // ---- apartment rent ----
  A(ART.doc("APARTMENT RENT", ["JAN · same amount", "FEB · same amount", "MAR · same amount"], { w: 560 }), 160, 160, S + .1, { kind: "drop", rot: -3 });
  K.sfx(S + .1, "print", -16);
  A(`<div class="xline">✗ no extra rent for your great month at work</div>`, 120, 640, T("great month"), { kind: "left" });
  K.sfx(T("great month"), "buzz", -20);
  A(`<div class="paper" style="width:900px;box-sizing:border-box;padding:30px 40px"><div class="label">CONVENTIONAL FRANCHISE · GENERALLY</div>
      <div style="font:900 56px/1.15 Fraunces,serif;color:#23262D;margin-top:16px">rent &amp; royalties based on a <span style="color:#C8372C">% of sales</span></div>
      <div style="font:900 56px/1.15 Fraunces,serif;color:#23262D;margin-top:8px">+ <span style="color:#B7790B">minimum rent payments</span></div></div>`, 900, 160, T("can work differently"), { kind: "drop", rot: 2 });
  K.sfx(T("can work differently"), "print", -15);
  A(`<div class="src" style="font-size:28px">Source: McDonald’s Corporation FY2025 Form 10-K — Franchise Arrangements</div>`, 900, 560, T("percentage of sales"), { kind: "fade" });
  // ---- the hypothetical ----
  const HY = 1300, XA = 160, XB = 1000;
  A(`<div class="hyp" style="font-size:44px;padding:14px 30px">Hypothetical terms — not McDonald’s pricing</div>`, 960, HY - 150, T("made-up numbers"), { center: true, kind: "slam", rot: -1 });
  K.sfx(T("made-up numbers"), "stamp", -12); K.hit(T("made-up numbers") + .05, 10);
  A(`<div class="xline" style="font-size:52px">not a McDonald’s quote · not an estimate of what a franchisee pays</div>`, 960, HY - 40, T("not a mcdonald's quote"), { center: true });
  const terms = T("say a restaurant");
  function card(x, title, at) {
    A(`<div class="paper" style="width:780px;height:760px;box-sizing:border-box;padding:30px 44px"><div class="label">${title}</div>
        <div class="hyp" style="font-size:22px;padding:6px 14px;margin-top:10px;text-align:center">HYPOTHETICAL TERMS — NOT McDONALD’S PRICING</div></div>`, x, HY + 80, at, { kind: "drop" });
    // the terms stay visible on both cards for the whole example
    row(x, HY + 230, "Rent rate", "10% of sales", at + .2, { style: "color:#23262D" });
    row(x, HY + 330, "Minimum rent", "$5,000", at + .35, { style: "color:#B7790B" });
    K.sfx(at + .1, "print", -16);
  }
  function row(x, y, k, v, at, o = {}) {
    A(`<div class="row" style="width:692px"><span class="k">${k}</span><span class="v" style="font-size:56px;${o.style || ""}">${v}</span></div>`, x + 44, y, at, { kind: "left" });
    K.sfx(at, o.sfx || "tick", o.db || -18);
  }
  card(XA, "MONTH 1", terms); card(XB, "MONTH 2", terms + .5);
  // month 1: $80,000 -> $8,000
  row(XA, HY + 450, "Sales", "$80,000", T("eighty thousand"), { sfx: "coin" });
  row(XA, HY + 550, "10% of sales", "$8,000", T("eight thousand dollars"));
  A(`<div class="mlab" style="color:#1F8A57;font-size:30px">above the minimum ✓</div>`, XA + 44, HY + 660, T("above the minimum"), { kind: "fade" });
  A(`<div class="tag yes" style="font-size:64px;padding:16px 30px">RENT: $8,000</div>`, XA + 390, HY + 760, T("rent is eight thousand"), { center: true, kind: "slam", rot: -2 });
  K.sfx(T("rent is eight thousand"), "stamp", -13); K.hit(T("rent is eight thousand") + .05, 8);
  // month 2: $40,000 -> $4,000 -> minimum $5,000
  row(XB, HY + 450, "Sales", "$40,000", T("sales fall to forty"), { sfx: "buzz", db: -20, style: "color:#C8372C" });
  row(XB, HY + 550, "10% of sales", "$4,000", T("comes to four thousand"));
  A(`<div class="mlab" style="color:#C8372C;font-size:30px">below the minimum → minimum applies</div>`, XB + 44, HY + 660, T("five-thousand-dollar floor"), { kind: "fade" });
  A(`<div class="tag no" style="font-size:64px;padding:16px 30px">RENT: $5,000</div>`, XB + 390, HY + 760, T("still owes five thousand"), { center: true, kind: "slam", rot: 2 });
  K.sfx(T("still owes five thousand"), "stamp", -12); K.hit(T("still owes five thousand") + .05, 11);
  loop(XB + 20, HY + 320, 740, 110, "#FFC24B", T("five-thousand-dollar floor"));
  A(`<div class="hand" style="font-size:54px">rent only — not royalties, wages, food or other costs</div>`, 960, HY + 900, T("doesn't include royalties"), { center: true });
  K.sfx(T("doesn't include royalties"), "pop", -18);
  // ---- why the structure matters ----
  const MY = 2700;
  const ch = A(`<svg width="1500" height="560" viewBox="0 0 1500 560" style="overflow:visible">
      <line x1="0" y1="520" x2="1500" y2="520" stroke="#F7E8C6" stroke-width="4" opacity=".5"/>
      <rect class="b1" x="200" y="200" width="320" height="320" rx="12" fill="#45C486"/><rect class="b2" x="900" y="320" width="320" height="200" rx="12" fill="#FF6A5C"/>
      <line x1="80" y1="320" x2="1420" y2="320" stroke="#FFC24B" stroke-width="6" stroke-dasharray="22 14"/>
      <text x="90" y="306" font-family="JetBrains Mono" font-weight="800" font-size="30" fill="#FFC24B">MINIMUM $5,000</text>
      <text x="360" y="180" font-family="Fraunces" font-weight="900" font-size="64" fill="#F7E8C6" text-anchor="middle">$8,000</text>
      <text x="1060" y="300" font-family="Fraunces" font-weight="900" font-size="64" fill="#F7E8C6" text-anchor="middle"></text>
      <text x="360" y="570" font-family="JetBrains Mono" font-weight="800" font-size="30" fill="#F7E8C6" text-anchor="middle">STRONGER MONTH</text>
      <text x="1060" y="570" font-family="JetBrains Mono" font-weight="800" font-size="30" fill="#F7E8C6" text-anchor="middle">WEAKER MONTH</text></svg>`, 210, MY, T("rent structure matters"), { kind: "fade" });
  A(`<div class="label" style="color:rgba(247,232,198,.75)">HYPOTHETICAL — RENT IN OUR MADE-UP EXAMPLE</div>`, 210, MY - 80, T("rent structure matters"), { kind: "fade" });
  const [b1, b2] = [".b1", ".b2"].map((q) => ch.querySelector(q));
  b1.style.transformBox = b2.style.transformBox = "fill-box"; b1.style.transformOrigin = b2.style.transformOrigin = "50% 100%";
  K.tick((t) => { b1.style.transform = `scaleY(${K.out((t - T("stronger month")) / .6)})`; b2.style.transform = `scaleY(${K.out((t - T("weaker month")) / .6)})`; });
  A(`<div class="big" style="font-size:64px">$5,000</div>`, 1150, MY + 180, T("weaker month") + .4, { kind: "pop" });
  A(`<div class="hand green" style="font-size:54px">landlord can get more</div>`, 260, MY + 620, T("get more rent"), { kind: "left" });
  A(`<div class="hand amber" style="font-size:54px">the floor limits how far it falls</div>`, 960, MY + 620, T("sets a limit"), { kind: "left" });
  K.sfx(T("stronger month"), "coin", -15); K.sfx(T("weaker month"), "tick", -16); K.sfx(T("sets a limit"), "stamp", -15);
  A(`<div class="stamp" style="font-size:60px;border-width:9px;padding:6px 24px 12px">BASED ON SALES — NOT PROFIT</div>`, 960, MY + 760, T("based on sales"), { center: true, kind: "slam", rot: -2 });
  K.sfx(T("based on sales"), "stamp", -12); K.hit(T("based on sales") + .05, 10);
  A(`<div class="hand" style="font-size:56px">rent can be owed even in a month with no profit</div>`, 960, MY + 900, T("doesn't make a profit"), { center: true });
  // ---- not risk-free for McDonald's ----
  const RY = 4000;
  A(`<div class="big" style="font-size:90px">not risk-free for McDonald’s</div>`, 960, RY - 80, T("risk-free"), { center: true, kind: "pop" });
  A(`<div class="paper" style="width:820px;height:300px;box-sizing:border-box;padding:30px 40px"><div class="label">THE MINIMUM</div>
      <div style="font:900 48px/1.15 Fraunces,serif;color:#23262D;margin-top:14px">an amount the operator owes — <span style="color:#C8372C">not a guarantee it gets paid</span></div></div>`, 120, RY + 80, T("a minimum is"), { kind: "drop", rot: -2 });
  A(`<div class="paper" style="width:820px;height:300px;box-sizing:border-box;padding:30px 40px"><div class="label">AT A LEASED SITE</div>
      <div style="font:900 48px/1.15 Fraunces,serif;color:#23262D;margin-top:14px">McDonald’s own lease <span style="color:#C8372C">doesn’t disappear</span> when fewer customers come</div></div>`, 1000, RY + 80, T("leasing the property"), { kind: "drop", rot: 2 });
  K.sfx(T("a minimum is"), "print", -15); K.sfx(T("leasing the property"), "print", -15);
  A(`<div class="tag yes" style="font-size:64px">both want: a busy restaurant</div>`, 960, RY + 470, T("same thing"), { center: true, kind: "slam", rot: -1 });
  A(`<div class="hand amber" style="font-size:60px">…different bills when it isn’t busy</div>`, 960, RY + 640, T("different bills"), { center: true });
  K.sfx(T("same thing"), "stamp", -14); K.sfx(T("different bills"), "pop", -17);
  cam([[S, 960, 420, .95], [T("made-up numbers") - .5, 960, HY + 380, .98], [T("ten percent of monthly sales") + .5, 960, HY + 420, .92],
       [T("eighty thousand") - .3, 580, HY + 450, 1.02], [T("rent is eight thousand") + .8, 580, HY + 470, 1.02],
       [T("sales fall to forty") - .3, 960, HY + 420, .92], [T("doesn't include royalties") + 1, 960, HY + 480, .9],
       [T("rent structure matters") - .2, 960, MY + 330, .9], [T("doesn't make a profit") + 1, 960, MY + 400, .88],
       [T("risk-free") - .3, 960, RY + 260, .95], [s.end + .1, 960, RY + 280, .97]]);
  K.beats([S, T("made-up numbers"), T("rent structure matters"), T("risk-free")]);
  [T("made-up numbers") - .7, T("rent structure matters") - .4, T("risk-free") - .5].forEach((t) => K.sfx(t, "whoosh", -20));
};
