// Scene 3 — Your burger is their sale. Two separate flows, two colours:
//   customer's purchase (green): customer -> franchised restaurant's sales;
//   franchisee's payments to McDonald's (red / amber): royalty (licence) and rent (property), separate charges.
// Company-operated vs franchised revenue; no "rent" line on the receipt; the agreement you never see.
SCENES[3] = function (K, C) {
  const s = C.scene(3, SX(3), 0), { T, A, E, arrow, loop, cam } = s, S = s.start;
  // ---- customer -> restaurant ----
  A(`<div class="chip" style="background:#45C486">THE CUSTOMER’S PURCHASE</div>`, 120, 100, S, { kind: "fade" });
  A(ART.person(170, "#5B8DEF"), 140, 260, S + .1, { kind: "pop" });
  A(`<div class="who">CUSTOMER</div>`, 225, 540, S + .2, { center: true, kind: "fade" });
  A(ART.burger(130), 420, 250, T("buy lunch"), { kind: "pop" }); K.sfx(T("buy lunch"), "pop", -16);
  arrow(380, 420, 760, 420, T("conventional mcdonald's franchise"), { color: "#45C486", width: 9 });
  A(`<div class="mlab" style="color:#45C486">lunch $ →</div>`, 470, 450, T("conventional mcdonald's franchise") + .3, { kind: "fade" });
  A(`<div class="node" style="width:560px;font-size:44px"><small>FRANCHISED RESTAURANT</small>the operator’s<br><span style="color:#1F8A57">SALES</span></div>`, 790, 300, T("that order is a sale"), { kind: "pop" });
  K.sfx(T("that order is a sale"), "coin", -14);
  // costs of running the place
  A(`<div class="hand" style="font-size:58px">out of sales: the costs of running the place</div>`, 1070, 620, T("costs of keeping"), { center: true });
  ["ingredients", "wages", "utilities", "equipment"].forEach((w, i) => {
    A(`<div class="paper" style="padding:12px 24px;font:800 38px 'JetBrains Mono',monospace;white-space:nowrap">− ${w}</div>`, 560 + i * 270, 720 + (i % 2) * 20, T(w), { kind: "drop", rot: (i % 2 ? 3 : -3) });
    K.sfx(T(w), "tick", -16);
  });
  // ---- franchisee -> McDonald's: royalty + rent ----
  const MX = 2200;
  A(`<div class="chip" style="background:#FF6A5C">THE FRANCHISEE’S PAYMENTS TO McDONALD’S</div>`, 1450, 100, T("what the operator owes"), { kind: "fade" });
  A(`<div class="node" style="width:440px"><small>THE COMPANY</small>McDonald’s<br>Corporation</div>`, MX, 330, T("what the operator owes") + .3, { kind: "pop" });
  K.sfx(T("what the operator owes"), "whoosh", -19);
  A(`<div class="hand amber" style="font-size:58px">two ongoing payments</div>`, MX + 220, 560, T("two ongoing payments"), { center: true });
  arrow(1360, 340, MX - 20, 300, T("a royalty"), { color: "#FFC24B", width: 9, bend: .1 });
  A(`<div class="paper" style="padding:12px 22px;font:800 40px 'JetBrains Mono',monospace;color:#B7790B">ROYALTY</div>`, 1560, 170, T("a royalty") + .2, { kind: "pop" });
  arrow(1360, 470, MX - 20, 470, T("and rent"), { color: "#FF6A5C", width: 9, bend: -.1 });
  A(`<div class="paper" style="padding:12px 22px;font:800 40px 'JetBrains Mono',monospace;color:#C8372C">RENT</div>`, 1600, 520, T("and rent") + .2, { kind: "pop" });
  K.sfx(T("a royalty"), "coin", -15); K.sfx(T("and rent"), "coin", -14);
  A(`<div class="mlab" style="color:#FFC24B;font-size:30px">royalty = the licence to run it as a McDonald’s</div>`, 1450, 880, T("the royalty is"), { kind: "left" });
  A(`<div class="mlab" style="color:#FF6A5C;font-size:30px">rent = the use of the restaurant property</div>`, 1450, 940, T("the rent is"), { kind: "left" });
  A(`<div class="hand" style="font-size:58px">separate charges · both can be tied to sales</div>`, 1900, 1040, T("separate charges"), { center: true });
  K.sfx(T("the royalty is"), "tick", -17); K.sfx(T("the rent is"), "tick", -17); K.sfx(T("separate charges"), "pop", -17);
  // ---- whose sale is it? ----
  const GY = 1700;
  A(`<div class="big" style="font-size:96px">“McDonald’s sales”</div>`, 1100, GY - 160, T("that distinction matters"), { center: true, kind: "pop" });
  K.sfx(T("that distinction matters"), "pop", -15);
  A(`<div class="paper" style="width:820px;height:640px;box-sizing:border-box;padding:34px 40px"><div class="label">COMPANY-OPERATED RESTAURANT</div>
      <div class="mono" style="margin-top:40px;font-size:40px">your lunch</div><div class="big" style="color:#23262D;font-size:70px;margin:10px 0">↓</div>
      <div class="mono" style="font-size:40px;font-weight:800;color:#1F8A57;white-space:normal">the corporation’s revenue</div></div>`, 160, GY, T("number like"), { kind: "drop" });
  A(`<div class="paper" style="width:820px;height:640px;box-sizing:border-box;padding:34px 40px"><div class="label">FRANCHISED RESTAURANT</div>
      <div class="mono" style="margin-top:40px;font-size:40px">your lunch</div><div class="big" style="color:#23262D;font-size:70px;margin:10px 0">↓</div>
      <div class="mono" style="font-size:40px;font-weight:800;color:#1F8A57;white-space:normal">the franchisee’s sale</div>
      <div class="mono" style="font-size:32px;color:#C8372C;margin-top:30px;white-space:normal">McDonald’s records the fees it earns from that business</div></div>`, 1060, GY, T("at a franchised restaurant"), { kind: "drop" });
  K.sfx(T("number like"), "print", -16); K.sfx(T("at a franchised restaurant"), "print", -16);
  A(`<div class="stamp" style="font-size:52px;border-width:8px;padding:6px 20px 12px">NOT THE WHOLE PRICE OF YOUR LUNCH</div>`, 1470, GY + 690, T("not the entire price"), { center: true, kind: "slam", rot: -3 });
  K.sfx(T("not the entire price"), "stamp", -13); K.hit(T("not the entire price") + .05, 9);
  // ---- no rent line on your receipt; the agreement you never see ----
  const RY = 3000;
  A(ART.doc("YOUR RECEIPT", ["1 × BURGER", "PAID ✓", "<s style='color:#C8372C'>RENT</s> — no such line"], { w: 520 }), 200, RY, T("no line on your receipt"), { kind: "drop", rot: -3 });
  K.sfx(T("no line on your receipt"), "print", -15);
  A(`<div class="xline">✗ no second charge at the window</div>`, 140, RY + 480, T("second charge"), { kind: "left" });
  K.sfx(T("second charge"), "buzz", -20);
  arrow(780, RY + 200, 1100, RY + 200, T("your lunch goes into"), { color: "#45C486" });
  A(`<div class="node" style="font-size:40px"><small>RESTAURANT</small>sales</div>`, 1130, RY + 130, T("your lunch goes into") + .3, { kind: "pop" });
  arrow(1400, RY + 200, 1640, RY + 200, T("those sales matter"), { color: "#FF6A5C" });
  const ag = A(`<div class="rcpt" style="width:440px;height:420px;position:relative"><div class="hd">FRANCHISE AGREEMENT</div><div class="redact" style="top:90px;border-radius:0 0 8px 8px"></div></div>`, 1670, RY - 20, T("separate agreement"), { kind: "drop", rot: 3 });
  A(`<div class="hand" style="font-size:56px">…that you never see</div>`, 1700, RY + 450, T("never see"), { kind: "left" });
  K.sfx(T("separate agreement"), "print", -15); K.hit(T("never see"), 6);
  A(`<div class="big" style="font-size:96px">What is McDonald’s giving the operator?</div>`, 1100, RY + 740, T("what exactly is"), { center: true, kind: "pop" });
  A(`<div class="hand amber">now imagine you’re the one signing…</div>`, 1100, RY + 640, T("now imagine"), { center: true });
  K.sfx(T("what exactly is"), "pop", -14);
  cam([[S, 760, 470, 1.15], [T("costs of keeping") - .3, 1000, 560, 1.0], [T("equipment") + .6, 1000, 560, 1.0],
       [T("what the operator owes") - .3, 1700, 560, .95], [T("separate charges") + 1.5, 1650, 600, .92],
       [T("that distinction matters") - .4, 1060, GY + 300, .82], [T("not the entire price") + 1.5, 1060, GY + 340, .82],
       [T("no line on your receipt") - .4, 1100, RY + 230, .9], [T("now imagine") - .4, 1100, RY + 420, .88], [s.end + .1, 1100, RY + 440, .9]]);
  K.beats([S, T("what the operator owes"), T("that distinction matters"), T("no line on your receipt")]);
  [T("that distinction matters") - .6, T("no line on your receipt") - .6].forEach((t) => K.sfx(t, "whoosh", -20));
};
