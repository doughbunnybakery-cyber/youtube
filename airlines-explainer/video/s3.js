// Scene 3 — Why American Express wants to buy miles. Two cards in a wallet; co-branded = both names;
// how card companies can earn (merchant fees / annual fees on cards that charge them / interest on carried balances),
// explicitly not three charges every cardholder pays; issuer costs; everyday spending; drawer vs. wallet.
SCENES[3] = function (K, C) {
  const s = C.scene(3, 8800, 0), { T, Te, A, E, arrow, loop, cam } = s, S = s.start;
  const cardHTML = (bg, inner) => `<div style="width:520px;height:328px;border-radius:28px;background:${bg};box-shadow:0 22px 36px rgba(0,0,0,.45);position:relative;overflow:hidden">
      <div style="position:absolute;left:40px;top:110px;width:84px;height:62px;border-radius:10px;background:#B78F2F"></div>${inner}</div>`;
  // ---- two cards in your wallet ----
  A(`<div class="label" style="color:rgba(247,232,198,.75)">ILLUSTRATION</div>`, 120, 80, S, { kind: "fade" });
  const cA = A(cardHTML("linear-gradient(135deg,#8C97A8,#5E6A7D)", `<div class="mono" style="position:absolute;left:40px;bottom:34px;color:#EDF1F7;font-size:32px;font-weight:800">BASIC REWARDS</div>`),
    220, 260, T("two cards"), { kind: "fly", from: [-300, 200], rot: -10 });
  const cB = A(cardHTML("linear-gradient(135deg,#F7E8C6,#E7C46A)", `<div class="mono" style="position:absolute;left:40px;bottom:34px;font-size:32px;font-weight:800">CARD CO. + AIRLINE ✈</div>
      <div class="cob" style="position:absolute;right:30px;top:30px;font:800 26px 'JetBrains Mono',monospace;color:#23262D;background:rgba(255,255,255,.6);padding:6px 12px;border-radius:8px">CO-BRANDED</div>`),
    1180, 260, T("two cards") + .3, { kind: "fly", from: [300, 200], rot: 10 });
  K.sfx(T("two cards"), "whoosh", -19); K.sfx(T("two cards") + .3, "whoosh", -20);
  A(`<div class="hand" style="font-size:60px;color:#AEB7C6">a reward you barely notice</div>`, 480, 640, T("barely notice") - .3, { center: true });
  // progress toward a trip
  const bar = A(`<div style="width:520px"><div class="label" style="color:rgba(247,232,198,.8)">PROGRESS TOWARD A TRIP ✈</div>
      <div style="margin-top:10px;height:28px;border-radius:14px;background:rgba(247,232,198,.2);overflow:hidden"><div class="fill" style="height:100%;width:0;background:#45C486"></div></div></div>`,
    1180, 630, T("getting closer") - .2, { kind: "fade" });
  const fill = bar.querySelector(".fill");
  K.tick((t) => { fill.style.width = 72 * K.out((t - T("getting closer")) / 2.2) + "%"; });
  K.sfx(T("getting closer"), "sparkle", -19);
  A(`<div class="big" style="font-size:90px">Which card do you pull out?</div>`, 960, 820, T("which card"), { center: true, kind: "pop", until: T("that's the bet") + .3 });
  K.sfx(T("which card"), "pop", -15);
  K.tick((t) => { const p = K.io((t - T("more likely")) / .5);
    cB.firstElementChild.style.boxShadow = p > 0 ? `0 22px 36px rgba(0,0,0,.45), 0 0 0 ${10 * p}px rgba(69,196,134,.55)` : "0 22px 36px rgba(0,0,0,.45)";
    cA.style.opacity = t > T("which card") ? Math.min(cA.style.opacity || 1, 1 - .5 * p) : cA.style.opacity; });
  K.sfx(T("more likely"), "ding", -16);
  // co-branded = both names
  loop(1150, 240, 590, 380, "#FFC24B", T("co-branded") - .2);
  A(`<div class="hand amber" style="font-size:64px">co-branded = both names on the card</div>`, 960, 860, T("both names"), { center: true });
  A(`<div class="paper" style="padding:22px 30px;font:900 46px/1.15 Fraunces,serif;width:720px;box-sizing:border-box"><div class="label">THE AIRLINE BRINGS</div>a brand + rewards some customers already care about</div>`,
    150, 980, T("the airline brings"), { kind: "drop", rot: -1 });
  A(`<div class="paper" style="padding:22px 30px;font:900 46px/1.15 Fraunces,serif;width:720px;box-sizing:border-box"><div class="label">THE CARD COMPANY GETS</div>a reason to <span style="color:#7B7F88">apply</span> — and to <span style="color:#1F8A57">keep using the card</span></div>`,
    1050, 980, T("card company gets"), { kind: "drop", rot: 1 });
  loop(1380, 1100, 380, 90, "#45C486", T("keep using"));
  K.sfx(T("co-branded") - .2, "pop", -18); K.sfx(T("the airline brings"), "stamp", -17); K.sfx(T("card company gets"), "stamp", -17); K.sfx(T("keep using"), "pop", -17);

  // ---- how card companies can earn, and what it costs ----
  const RY = 1500;
  A(`<div class="big" style="font-size:80px">How card companies <span class="green">can</span> earn</div>`, 960, RY, T("card companies can earn") - .2, { center: true, kind: "pop" });
  [["merchant fees", "paid by stores that accept the card", T("merchant fees")],
   ["annual fees", "only on cards that charge them", T("annual fees")],
   ["interest", "only from customers who carry a balance", T("interest from")]].forEach(([h, sub, t], i) => {
    A(`<div class="paper" style="width:560px;height:220px;box-sizing:border-box;padding:28px 32px"><div style="font:900 64px/1 Fraunces,serif;color:#1F8A57">+ ${h}</div>
        <div class="mono" style="font-size:31px;color:#7B7F88;margin-top:18px;white-space:normal">${sub}</div></div>`, 90 + i * 600, RY + 150, t, { kind: "drop", rot: [-1.5, 1, -1][i] });
    K.sfx(t, "coin", -16);
  });
  A(`<div class="stamp" style="font-size:66px;border-width:9px;padding:10px 28px 16px;background:rgba(31,43,64,.85)">NOT EVERY CARDHOLDER PAYS ALL THREE</div>`,
    960, RY + 420, T("aren't three charges"), { center: true, kind: "slam", rot: -2 });
  K.sfx(T("aren't three charges"), "stamp", -12); K.hit(T("aren't three charges") + .05, 8);
  A(`<div class="paper" style="width:860px;box-sizing:border-box;padding:26px 32px"><div class="label">EXAMPLE CARDHOLDER</div>
      <div style="font:900 50px/1.15 Fraunces,serif;margin-top:10px">pays no interest — still valuable if they spend on the card regularly</div></div>`,
    90, RY + 600, T("a person who doesn't"), { kind: "drop", rot: -1 });
  A(`<div class="paper" style="width:820px;box-sizing:border-box;padding:26px 32px"><div class="label">THE ISSUER STILL HAS COSTS</div>
      <div style="font:900 50px/1.2 Fraunces,serif;margin-top:10px;color:#C8372C">− rewards<br>− risk some balances won't be repaid</div></div>`,
    1010, RY + 600, T("still has costs"), { kind: "drop", rot: 1 });
  K.sfx(T("a person who doesn't"), "print", -16); K.sfx(T("still has costs"), "print", -16); K.sfx(T("won't get repaid") - .2, "buzz", -18);

  // ---- everyday spending ----
  const WY = 2650, days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  A(`<div class="hand" style="font-size:66px">most people don't buy a plane ticket every week…</div>`, 960, WY - 220, T("most people"), { center: true });
  days.forEach((d, i) => {
    A(`<div class="paper" style="width:210px;height:250px;box-sizing:border-box;padding:18px;text-align:center"><div class="label">${d}</div>
        <div style="font-size:90px;margin-top:20px">🛒</div><div class="mono" style="font-size:30px;font-weight:800">✓ card</div></div>`, 160 + i * 230, WY, T("normal things") + i * .14, { kind: "pop" });
    if (i % 2 === 0) K.sfx(T("normal things") + i * .14, "tick", -19);
  });
  A(`<div class="hand amber" style="font-size:66px">…but they buy normal things all the time</div>`, 960, WY + 300, T("normal things") + .6, { center: true });
  A(`<div class="big" style="font-size:78px">the card you reach for when there's <span class="amber">no trip in sight</span></div>`, 960, WY + 440, T("it's competing"), { center: true, kind: "pop" });
  K.sfx(T("it's competing"), "pop", -15);

  // ---- welcome bonus: drawer or wallet? ----
  const DY = 3550;
  A(`<div class="chip" style="font-size:44px">WELCOME BONUS → tries the card</div>`, 960, DY, T("welcome bonus"), { center: true, kind: "pop" });
  A(`<div class="big" style="font-size:70px;color:#AEB7C6">in a drawer?</div>`, 520, DY + 200, T("in a drawer"), { center: true, kind: "drop" });
  A(`<div class="big green" style="font-size:70px">stays in the wallet?</div>`, 1400, DY + 200, T("stays in the wallet"), { center: true, kind: "drop" });
  arrow(860, DY + 80, 600, DY + 190, T("in a drawer") - .2, { width: 7 });
  arrow(1060, DY + 80, 1320, DY + 190, T("stays in the wallet") - .2, { width: 7, color: "#45C486" });
  K.sfx(T("welcome bonus"), "ding", -16); K.sfx(T("in a drawer"), "stamp", -17); K.sfx(T("stays in the wallet"), "sparkle", -17);

  cam([[S - .3, 960, 500, 1.0], [T("which card") - .3, 960, 560, .96], [T("co-branded") - .4, 1240, 480, 1.08], [T("the airline brings") - .5, 960, 780, .9],
       [T("keep using") + 1.2, 960, 800, .9], [T("card companies can earn") - .5, 960, 1840, .9], [T("aren't three charges") - .2, 960, 1880, .88],
       [T("a person who doesn't") - .3, 960, 2000, .9], [T("won't get repaid") + .8, 960, 2010, .9],
       [T("that's why the grocery") - .3, 960, 2740, .85], [T("welcome bonus") - .4, 960, 3640, 1.0], [s.end + .1, 960, 3660, 1.03]]);
  K.beats([S, T("that's the bet"), T("card companies can earn"), T("that's why the grocery"), T("welcome bonus")]);
  [T("the airline brings") - .6, T("card companies can earn") - .6, T("that's why the grocery") - .5, T("welcome bonus") - .5].forEach((t) => K.sfx(t, "whoosh", -20));
};
