// Short 01 style test: "How Many Costco Trips Cover the $65 Fee?"
// Native 9:16, 1× speed, same voiceover. Adds motion (counters, growing bars, punch-ins, shake,
// stamp) and timed sound effects. window.SFX lists the effects; tools/render_short01.js mixes them.
(function () {
  const { scene, clamp, ease, easeIO } = window.ENGINE;
  const sc = scene(4), { add, tick } = sc;
  const V = sc.s.vo_start, G = (x) => V + x;          // G(local seconds in scene-5 VO) -> timeline time
  // Sentence starts in the scene-5 VO (snapped to real pauses) and word cues inside them.
  const S = { say: 4.61, seven: 8.36, ahead: 11.34, three: 15.85, short: 18.91, imag: 21.23, but: 25.87, end: 31.64 };
  const C = { ten: 5.2, sevenTrips: 8.75, seventy: 10.0, fiveAhead: 12.8, fee: 14.1, threeTrips: 16.4, thirty: 17.9,
              stillShort: 20.0, imaginary: 21.6, easyYes: 28.9, badDeal: 30.3 };
  const X = 60, W = 960;
  const SFX = (window.SFX = []);
  const sfx = (local, name, db = -14) => SFX.push({ t: G(local), name, db });

  // ---------- ambient background: slow drifting dots ----------
  const bg = add(`<svg width="1300" height="2200" xmlns="http://www.w3.org/2000/svg">
      <defs><pattern id="dots" width="60" height="60" patternUnits="userSpaceOnUse">
      <circle cx="30" cy="30" r="3" fill="#D9D1C3"/></pattern></defs>
      <rect width="1300" height="2200" fill="url(#dots)"/></svg>`, { x: -110, y: -140, in: sc.s.start, out: sc.s.end, fade: 0.01 });
  tick((t) => { bg.style.transform = `translate(${Math.sin(t * 0.25) * 30}px, ${((t * 12) % 60) - 30}px)`; });
  add(`<div class="tag">Hypothetical</div>`, { x: 0, y: 110, in: G(S.say - 0.3), out: G(S.end + 1), style: { right: "60px", left: "auto" } });

  // ---------- camera: punch-ins on key numbers, shake on "short" ----------
  const stage = document.getElementById("stage");
  const punches = [C.ten, C.seventy, C.fiveAhead, C.thirty, C.stillShort, C.imaginary, C.easyYes, C.badDeal];
  tick((t) => {
    const l = t - V; let z = 1;
    for (const p of punches) { const d = l - p; if (d > 0 && d < 1.2) z += 0.045 * Math.sin(Math.PI * Math.min(d / 0.25, 1)) * Math.exp(-d * 2.5) + 0.0; }
    const sd = l - C.stillShort, shake = sd > 0 && sd < 0.45 ? Math.sin(sd * 70) * 14 * (1 - sd / 0.45) : 0;
    stage.style.transform = `translateX(${shake}px) scale(${z})`;
  });

  // ---------- beat 1: "$10 saved per trip" ----------
  add(`<div class="center"><div style="font-size:300px;font-weight:900;color:var(--green);letter-spacing:-10px;line-height:1">$10</div>
       <div class="h2" style="margin-top:10px">saved per trip</div>
       <div class="body muted" style="margin-top:16px">on things you’d buy anyway</div></div>`,
    { x: X, y: 560, w: W, in: G(C.ten - 0.15), out: G(S.seven - 0.1), anim: "pop" });
  const coin = add(`<svg width="150" height="150" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#E7C46A" stroke="#B8902A" stroke-width="6"/>
       <text x="50" y="64" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#8A6A1E">$</text></svg>`,
    { x: 820, y: 0, in: G(C.ten), out: G(S.seven - 0.1), fade: 0.1 });
  tick((t) => { const d = clamp((t - G(C.ten)) / 0.7); coin.style.top = (300 + 260 * (1 - Math.pow(1 - d, 2)) - 60 * Math.sin(Math.PI * clamp((d - 0.7) / 0.3))) + "px"; coin.style.transform = `rotate(${d * 360}deg)`; });
  sfx(C.ten - 0.15, "whoosh", -18); sfx(C.ten + 0.55, "coin", -16);

  // ---------- beats 2–5: trips, savings counter, savings vs fee bars ----------
  const BASE = 1440, PX = 7;                         // bar baseline and px per dollar
  const shopperLabel = add(`<div class="h3" data-who>Shopper 1</div>`, { x: X, y: 230, w: W, in: G(S.seven - 0.2), out: G(S.imag), anim: "left" });
  const who = shopperLabel.querySelector("[data-who]");
  const trips = add(`<div style="display:flex;gap:30px">${Array.from({ length: 7 }, (_, k) =>
      `<div data-t style="width:110px;height:110px;border-radius:50%;border:5px solid var(--line);display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:850;color:#fff">${k + 1}</div>`).join("")}</div>`,
    { x: X, y: 310, w: W, in: G(S.seven - 0.2), out: G(S.imag), anim: "up" });
  const dots = [...trips.querySelectorAll("[data-t]")];
  const tripsLabel = add(`<div class="body muted" style="font-size:32px">trips × $10 saved</div>`, { x: X, y: 440, w: W, in: G(S.seven), out: G(S.imag) });
  const counter = add(`<div style="display:flex;align-items:baseline;gap:20px"><span data-n style="font-size:190px;font-weight:900;letter-spacing:-6px;color:var(--green)">$0</span>
      <span class="h3 muted">saved</span></div>`, { x: X, y: 500, w: W, in: G(S.seven), out: G(S.imag), anim: "up" });
  const num = counter.querySelector("[data-n]");
  const bars = add(`<div style="position:relative;width:${W}px;height:760px">
      <div data-saved style="position:absolute;left:140px;bottom:80px;width:280px;height:0;background:var(--green);border-radius:16px 16px 0 0"></div>
      <div data-fee style="position:absolute;left:540px;bottom:80px;width:280px;height:0;background:var(--red);border-radius:16px 16px 0 0"></div>
      <div data-savedv style="position:absolute;left:140px;width:280px;text-align:center;font-size:56px;font-weight:850;color:var(--green)">$0</div>
      <div data-feev style="position:absolute;left:540px;width:280px;text-align:center;font-size:56px;font-weight:850;color:var(--red);opacity:0">$65</div>
      <div style="position:absolute;left:60px;right:60px;bottom:74px;height:6px;background:var(--ink);border-radius:3px"></div>
      <div style="position:absolute;left:140px;width:280px;bottom:20px;text-align:center;font-size:36px;font-weight:750">Saved</div>
      <div data-feel style="position:absolute;left:540px;width:280px;bottom:20px;text-align:center;font-size:36px;font-weight:750;opacity:0">Annual fee</div>
      <div data-gap style="position:absolute;left:130px;width:300px;border:6px dashed var(--red);border-radius:14px;opacity:0"></div>
    </div>`, { x: X, y: BASE - 680, w: W, in: G(S.seven), out: G(S.imag), anim: "up" });
  const q = (s) => bars.querySelector(s);
  const savedBar = q("[data-saved]"), feeBar = q("[data-fee]"), savedV = q("[data-savedv]"), feeV = q("[data-feev]"), feeL = q("[data-feel]"), gap = q("[data-gap]");
  const ahead = add(`<div class="pill" style="background:var(--green);color:#fff;font-size:54px;padding:18px 36px;box-shadow:0 10px 24px rgba(47,143,91,.35)">+$5 ahead</div>`,
    { x: 330, y: 755, in: G(C.fiveAhead), out: G(S.three), anim: "pop" });
  const shortPill = add(`<div class="pill" style="background:var(--red);color:#fff;font-size:54px;padding:18px 36px;box-shadow:0 10px 24px rgba(200,67,58,.35)">−$35 short</div>`,
    { x: 330, y: 755, in: G(C.stillShort - 0.1), out: G(S.imag), anim: "pop" });

  // timeline of the savings amount (dollars) and trips lit
  const savedAt = (l) => {
    if (l < S.three) return 70 * easeIO((l - C.sevenTrips) / (C.seventy - C.sevenTrips + 0.3));
    return 70 - 40 * easeIO((l - C.threeTrips) / (C.thirty - C.threeTrips + 0.2));
  };
  const tripsAt = (l) => (l < S.three ? Math.floor(7 * clamp((l - C.sevenTrips + 0.15) / 1.4) + (l >= C.sevenTrips - 0.15 ? 1 : 0))
                                     : Math.min(3, Math.floor(3 * clamp((l - C.threeTrips + 0.1) / 0.8)) + 1));
  tick((t) => {
    const l = t - V;
    const saved = Math.max(0, savedAt(l));
    const lit = l < S.three ? Math.min(7, Math.ceil(saved / 10 - 0.05)) : Math.min(3, Math.max(0, tripsAt(l)));
    const second = l >= S.three - 0.05;
    who.textContent = second ? "Shopper 2" : "Shopper 1";
    num.textContent = "$" + Math.round(saved);
    num.style.color = second ? "var(--blue)" : "var(--green)";
    dots.forEach((d, k) => {
      const on = k < lit, color = second ? "#2D5BA8" : "#2F8F5B";
      d.style.background = on ? color : "transparent"; d.style.borderColor = on ? color : "var(--line)";
      d.style.opacity = second && k >= 3 ? 0.25 : 1;
      d.style.transform = on && k === lit - 1 ? "scale(1.12)" : "scale(1)";
    });
    savedBar.style.height = saved * PX + "px"; savedBar.style.background = second ? "var(--blue)" : "var(--green)";
    savedV.style.bottom = (80 + saved * PX + 12) + "px"; savedV.textContent = "$" + Math.round(saved);
    savedV.style.color = second ? "var(--blue)" : "var(--green)";
    const f = ease((l - (S.ahead + 0.1)) / 0.8);
    feeBar.style.height = 65 * PX * f + "px"; feeV.style.bottom = (80 + 65 * PX * f + 12) + "px";
    feeV.style.opacity = feeL.style.opacity = f;
    const g = ease((l - C.stillShort + 0.1) / 0.3);
    gap.style.opacity = g; gap.style.bottom = (80 + 30 * PX) + "px"; gap.style.height = (35 * PX) + "px";
  });
  // sounds for beats 2–5
  { const T = C.seventy - C.sevenTrips + 0.3; for (let k = 0; k < 7; k++) { // time when savings first exceeds k*10
    let lo = 0, hi = 1; const target = (k * 10 + 0.05) / 70; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; (easeIO(m) < target ? (lo = m) : (hi = m)); }
    sfx(C.sevenTrips + hi * T, "tick", -17); } }
  sfx(C.seventy + 0.25, "ding", -15);
  sfx(S.ahead + 0.1, "whoosh", -20);
  sfx(C.fiveAhead, "sparkle", -15);
  sfx(S.three - 0.05, "whoosh", -18);
  for (let k = 0; k < 3; k++) sfx(C.threeTrips - 0.1 + (k * 0.8) / 3, "tick", -17);
  sfx(C.stillShort - 0.1, "buzz", -17);

  // ---------- beat 6: imaginary math stamp ----------
  add(`<div style="border:12px solid var(--red);color:var(--red);font-size:120px;font-weight:900;padding:14px 40px;border-radius:24px;letter-spacing:4px;text-align:center;line-height:1;background:rgba(255,255,255,.6)">IMAGINARY<br>MATH</div>`,
    { x: 150, y: 600, in: G(C.imaginary), out: G(S.but), anim: "pop", fade: 0.18 });
  add(`<div class="card body center">Not a claim about what the average Costco member saves.</div>`,
    { x: X, y: 1060, w: W, in: G(C.imaginary + 1.0), out: G(S.but), anim: "up" });
  sfx(C.imaginary - 0.05, "stamp", -12);

  // ---------- beat 7: same membership, two verdicts ----------
  add(`<div class="h1 center">Same membership.</div>`, { x: X, y: 300, w: W, in: G(S.but + 0.3), out: G(S.end + 2), anim: "up" });
  add(`<div class="card" style="display:flex;align-items:center;justify-content:space-between;background:var(--green-soft);padding:44px 50px">
       <div><div class="body muted">7 trips</div><div class="h2">Easy yes</div></div><div style="font-size:130px;color:var(--green);font-weight:900">✓</div></div>`,
    { x: X, y: 560, w: W, in: G(C.easyYes - 0.1), out: G(S.end + 2), anim: "left" });
  add(`<div class="card" style="display:flex;align-items:center;justify-content:space-between;background:var(--red-soft);padding:44px 50px">
       <div><div class="body muted">3 trips</div><div class="h2">Bad deal</div></div><div style="font-size:130px;color:var(--red);font-weight:900">✗</div></div>`,
    { x: X, y: 880, w: W, in: G(C.badDeal - 0.1), out: G(S.end + 2), anim: "right" });
  sfx(S.but + 0.3, "whoosh", -18);
  sfx(C.easyYes - 0.1, "pop", -13);
  sfx(C.badDeal - 0.1, "pop", -13);
})();
