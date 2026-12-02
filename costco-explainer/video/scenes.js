// Scene builders. All words on screen are live text in this file: edit here, then re-render.
// Cue helpers inside each scene:  P(paragraph, fraction) -> time,  W(seconds into scene VO) -> time.
(function () {
  const { scene, make, clamp, ease, easeIO, TL } = window.ENGINE;
  const pad = (n) => String(n).padStart(2, "0");
  const FY = "Costco FY2026, ended August 30, 2026";

  // ---------- shared art (simple flat illustrations; no real store or brand imagery) ----------
  let cardN = 0;
  const memberCard = (w = 440) => { const id = "cg" + (++cardN); return `
    <svg width="${w}" viewBox="0 0 440 270" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2D5BA8"/><stop offset="1" stop-color="#1B3A72"/></linearGradient></defs>
      <rect x="4" y="4" width="432" height="262" rx="26" fill="url(#${id})"/>
      <rect x="4" y="56" width="432" height="40" fill="#14294F" opacity=".55"/>
      <rect x="34" y="122" width="64" height="48" rx="8" fill="#E7C46A"/>
      <text x="34" y="214" font-family="Inter" font-weight="800" font-size="34" fill="#fff" letter-spacing="4">MEMBER</text>
      <text x="34" y="246" font-family="Inter" font-weight="500" font-size="20" fill="#C9D6EE">Annual membership</text>
    </svg>`; };
  const cart = (w = 170, color = "#1E2533") => `
    <svg width="${w}" viewBox="0 0 170 140" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 14h26l18 82h92l16-58H40"/><circle cx="64" cy="122" r="11"/><circle cx="132" cy="122" r="11"/></svg>`;
  const pallet = (w = 120, c = "#C98A3B") => `
    <svg width="${w}" viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="8" width="42" height="34" rx="3" fill="${c}"/><rect x="62" y="8" width="42" height="34" rx="3" fill="${c}" opacity=".85"/>
      <rect x="14" y="44" width="90" height="34" rx="3" fill="${c}" opacity=".92"/>
      <rect x="6" y="80" width="108" height="8" fill="#7A5A33"/><rect x="10" y="88" width="14" height="10" fill="#7A5A33"/>
      <rect x="53" y="88" width="14" height="10" fill="#7A5A33"/><rect x="96" y="88" width="14" height="10" fill="#7A5A33"/></svg>`;
  const station = (label, icon) => `
    <div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:220px">
      <div style="width:110px;height:110px;border-radius:24px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,.08);font-size:56px">${icon}</div>
      <div style="font-size:28px;font-weight:700">${label}</div></div>`;

  function chrome(sc, n, opts = {}) {
    sc.add(`<div class="chapter">${pad(n)} · ${sc.s.title}</div>`, { x: 80, y: 52, in: opts.chapterIn ?? sc.START + 0.3 });
  }
  const tag = (sc, text, a, b) => sc.add(`<div class="tag">${text}</div>`, { x: 1560, y: 44, in: a, out: b, style: { width: "auto", right: "80px", left: "auto" } });
  const source = (sc, text, a, b) => sc.add(`<div class="source">${text}</div>`, { x: 80, y: 1012, in: a, out: b });

  // ---------- chapter cards between scenes ----------
  TL.scenes.forEach((s, i) => {
    if (!s.card) return;
    const sc = scene(i);
    sc.add(`<div class="center"><div style="font-size:30px;font-weight:700;color:var(--blue);letter-spacing:4px">PART ${i + 1}</div>
      <div class="h1" style="margin-top:18px">${s.title}</div>
      <div style="margin:34px auto 0;width:120px;height:8px;border-radius:4px;background:var(--red)"></div></div>`,
      { x: 160, y: 400, w: 1600, in: s.card.start + 0.15, out: s.card.end - 0.45, anim: "up", fade: 0.4 });
  });

  // ======================= SCENE 1 =======================
  (function () {
    const sc = scene(0), { P, W, add, tick, END } = sc;
    chrome(sc, 1, { chapterIn: W(6.4) });
    tag(sc, "Illustration", W(0), END);
    // warehouse illustration (generic, unbranded)
    add(`<svg width="1920" height="1080" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="862" width="1920" height="218" fill="#E4DCCD"/>
        <rect x="0" y="858" width="1920" height="6" fill="#CFC5B3"/>
        <g transform="translate(860,380)">
          <rect x="0" y="40" width="980" height="440" fill="#B9C3CF"/>
          ${Array.from({ length: 24 }, (_, k) => `<rect x="${k * 41}" y="40" width="3" height="440" fill="#A6B1BE"/>`).join("")}
          <rect x="-12" y="22" width="1004" height="30" fill="#6C7A8C"/>
          <rect x="320" y="250" width="300" height="230" fill="#2A3342"/>
          <rect x="336" y="266" width="130" height="214" fill="#3B4656"/><rect x="474" y="266" width="130" height="214" fill="#3B4656"/>
          <rect x="300" y="110" width="340" height="86" rx="10" fill="#fff"/>
          <text x="470" y="167" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#1E2533" letter-spacing="6">WAREHOUSE</text>
        </g></svg>`, { x: 0, y: 0, in: sc.s.start, out: END });
    // shopper (walks toward the door)
    const shopper = add(`<svg width="90" height="200" viewBox="0 0 90 200" xmlns="http://www.w3.org/2000/svg">
        <circle cx="45" cy="26" r="20" fill="#1E2533"/>
        <rect x="27" y="50" width="36" height="76" rx="16" fill="#C8433A"/>
        <line id="legA" x1="38" y1="120" x2="38" y2="192" stroke="#1E2533" stroke-width="12" stroke-linecap="round"/>
        <line id="legB" x1="52" y1="120" x2="52" y2="192" stroke="#1E2533" stroke-width="12" stroke-linecap="round"/>
      </svg>`, { x: 0, y: 668, in: sc.s.start, out: END, fade: 0.01 });
    const legA = shopper.querySelector("#legA"), legB = shopper.querySelector("#legB");
    tick((t) => {
      const p = easeIO((t - W(0)) / 8.5);
      shopper.style.left = (120 + p * 900) + "px";
      const walking = p > 0 && p < 1 ? Math.sin(t * 9) * 16 : 0;
      legA.setAttribute("x2", 38 + walking); legB.setAttribute("x2", 52 - walking);
    });
    // opening question
    add(`<div class="h2">“Before you can buy anything, it’s…”</div>`, { x: 80, y: 150, w: 760, in: W(0.25), out: P(2, 0), anim: "up" });
    add(`<div style="font-size:200px;font-weight:900;letter-spacing:-6px;color:var(--red);line-height:1">$65</div>`,
      { x: 80, y: 300, in: W(4.84), out: P(2, 0), anim: "pop" });
    add(`<div class="card body" style="font-weight:700">$65/year — U.S. Gold Star membership</div>`,
      { x: 80, y: 520, w: 800, in: W(5.4), out: P(3, 0), anim: "up" });
    // membership card appears before the cart
    add(memberCard(380), { x: 1215, y: 150, in: W(5.0), out: END, anim: "pop" });
    add(`<div style="display:flex;align-items:center;gap:18px">${cart(130, "#8A919D")}<div class="body muted" style="font-size:28px">Shopping comes<br>after the card</div></div>`,
      { x: 1020, y: 900, in: W(9.28), out: P(3, 0), anim: "up" });
    // most stores vs Costco
    add(`<div class="card"><div class="body"><span class="muted">Most stores:</span> walk in free</div>
        <div class="body" style="margin-top:14px"><span class="muted">Costco:</span> <b>the fee is the deal</b></div></div>`,
      { x: 80, y: 690, w: 800, in: W(13.0), out: P(3, 0), anim: "up" });
    // nearly $6B
    add(`<div class="card"><div class="body muted" style="font-size:28px">Membership fees, fiscal 2026</div>
        <div style="font-size:96px;font-weight:850;letter-spacing:-2px;color:var(--blue)">$5.907 billion</div>
        <div class="source">${FY}</div></div>`, { x: 80, y: 190, w: 760, in: W(21.73), out: P(4, 0), anim: "up" });
    add(`<div class="card"><div style="display:flex;align-items:center;gap:26px">
        <div style="font-size:120px;font-weight:900;color:var(--red);letter-spacing:-3px">≈2¢</div>
        <div class="body">out of every <b>$1</b><br>Costco brought in</div></div></div>`,
      { x: 80, y: 520, w: 760, in: W(27.84), out: P(4, 0), anim: "up" });
    add(`<div class="h2">How does ~2% change a <span style="color:var(--blue)">$300-billion</span> retailer?</div>`,
      { x: 80, y: 190, w: 740, in: W(31.0), out: END, anim: "up" });
    add(`<div class="h2">Why put a <span style="color:var(--red)">paywall</span> at the front door?</div>`,
      { x: 80, y: 480, w: 740, in: W(36.43), out: END, anim: "up" });
    // gate across the door
    add(`<div style="width:340px;height:30px;background:var(--red);border-radius:6px;box-shadow:0 4px 0 #8E2A23"></div>
        <div style="margin-top:12px;text-align:center;font-weight:900;font-size:30px;color:var(--red);letter-spacing:3px">PAYWALL?</div>`,
      { x: 1160, y: 740, in: W(39.68), out: END, anim: "pop" });
  })();

  // ======================= SCENE 2 =======================
  (function () {
    const sc = scene(1), { P, add, tick, END, START } = sc;
    chrome(sc, 2);
    add(`<div class="h2">Two ways Costco gets paid</div><div class="source" style="font-size:26px;margin-top:8px">${FY}</div>`,
      { x: 80, y: 100, w: 1400, in: START + 0.2, out: P(5, 0.35), anim: "up" });
    const rec = (head, sub, label, value, color) => `
      <div class="receipt"><div style="font-size:26px;letter-spacing:3px;color:${color};font-weight:700">${head}</div>
      <div style="font-size:26px;color:var(--muted);margin-top:8px">${sub}</div><hr>
      <div class="row" data-line style="font-family:Inter;font-weight:700;font-size:38px;display:block">${label}<br><span style="font-size:64px;color:${color};font-weight:850">${value}</span></div></div>`;
    const recA = add(rec("① SALES", "Groceries · TVs · Gas", "Net sales:", "$297.247 billion", "var(--blue)"),
      { x: 160, y: 270, w: 760, in: P(0, 0.3), out: P(3, 0.35), anim: "left" });
    const recB = add(rec("② MEMBERSHIP", "The fee to be a member", "Membership fees:", "$5.907 billion", "var(--red)"),
      { x: 1000, y: 270, w: 760, in: P(0, 0.5), out: P(3, 0.35), anim: "right" });
    const lineA = recA.querySelector("[data-line]"), lineB = recB.querySelector("[data-line]");
    tick((t) => {
      lineA.style.opacity = ease((t - P(1, 0.6)) / 0.5);
      lineB.style.opacity = ease((t - P(2, 0.3)) / 0.5);
    });
    add(`<div class="card" style="text-align:center"><span class="body" style="font-weight:700">Total revenue: </span>
        <span style="font-size:56px;font-weight:850">$303.154 billion</span></div>`,
      { x: 460, y: 760, w: 1000, in: P(3, 0.02), out: P(3, 0.35), anim: "up" });

    // $100 bill: 100 cells, 98 sales (blue) + 2 membership (red)
    const cells = Array.from({ length: 100 }, (_, k) => {
      const col = k % 25, row = Math.floor(k / 25);
      return `<rect data-c="${k}" x="${70 + col * 33}" y="${92 + row * 66}" width="28" height="58" rx="5" fill="${k >= 98 ? "#C8433A" : "#2D5BA8"}"/>`;
    }).join("");
    const bill = add(`<svg width="1000" height="440" viewBox="0 0 1000 440" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="988" height="428" rx="26" fill="#E6EEDD" stroke="#9DB08A" stroke-width="6"/>
        <rect x="26" y="26" width="948" height="388" rx="16" fill="none" stroke="#B9C8A9" stroke-width="3" stroke-dasharray="10 8"/>
        <text x="50" y="72" font-family="Inter" font-weight="900" font-size="40" fill="#6F8460">$100</text>
        <text x="950" y="72" text-anchor="end" font-family="Inter" font-weight="900" font-size="40" fill="#6F8460">$100</text>
        ${cells}
        <rect x="${70 + 23 * 33 - 8}" y="${92 + 3 * 66 - 8}" width="${2 * 33 + 10}" height="74" rx="10" fill="none" stroke="#C8433A" stroke-width="5"/>
      </svg>
      <div style="display:flex;gap:40px;margin-top:22px;font-size:34px;font-weight:700">
        <div><span style="color:var(--blue)">■</span> ≈ $98 from sales</div><div><span style="color:var(--red)">■</span> ≈ $2 from membership fees</div></div>`,
      { x: 100, y: 270, in: P(3, 0.38), out: P(5, 0.35), anim: "up" });
    const rects = [...bill.querySelectorAll("[data-c]")];
    tick((t) => {
      const fill = clamp((t - P(3, 0.42)) / 3.2) * 100;
      const pulse = t > P(4, 0.55) ? 0.55 + 0.45 * Math.abs(Math.sin((t - P(4, 0.55)) * 2.2)) : 1;
      rects.forEach((r, k) => {
        const on = k < fill;
        r.style.opacity = on ? (k < 98 ? pulse : 1) : 0.12;
      });
    });
    // main financial chart legend: exact labels
    add(`<div class="card" style="padding:40px 44px">
        <div class="source" style="font-size:24px;margin-bottom:18px">${FY}</div>
        <div style="font-size:32px;font-weight:700;line-height:1.6;white-space:nowrap">
          <div><span style="color:var(--blue)">■</span> Net sales: $297.247 billion</div>
          <div><span style="color:var(--red)">■</span> Membership fees: $5.907 billion</div>
          <div style="border-top:3px solid var(--line);margin-top:10px;padding-top:10px">Total revenue: $303.154 billion</div>
        </div>
        <div class="source" style="margin-top:22px">Source: Costco FY2026 results, fiscal year ended August 30, 2026</div></div>`,
      { x: 1150, y: 270, w: 700, in: P(3, 0.38), out: P(5, 0.35), anim: "right" });
    add(`<div class="card body" style="display:flex;gap:24px;align-items:center">
        <span class="x" style="font-size:54px">✗</span>
        <span>“Just a subscription company with a store attached” doesn’t explain the other <b style="color:var(--blue)">$98</b>.</span></div>`,
      { x: 100, y: 850, w: 1740, in: P(4, 0.05), out: P(5, 0.35), anim: "up" });
    // revenue vs kept
    add(`<div style="display:flex;gap:60px;align-items:center;justify-content:center">
        <div class="card center" style="width:600px"><div class="h3" style="color:var(--blue)">Revenue</div><div class="body">how much money came in</div></div>
        <div style="font-size:90px;font-weight:900;color:var(--red)">≠</div>
        <div class="card center" style="width:600px"><div class="h3" style="color:var(--green)">What it kept</div><div class="body">and what it spent to earn the next dollar</div></div></div>`,
      { x: 80, y: 250, w: 1760, in: P(5, 0.05), out: END, anim: "up" });
    add(`<div style="display:flex;align-items:center;justify-content:center;gap:30px">
        ${station("Supplier", "🏭")}<div style="font-size:60px;color:var(--muted)">→</div>
        ${station("Warehouse", "📦")}<div style="font-size:60px;color:var(--muted)">→</div>
        ${station("Your cart", cart(70))}</div>`,
      { x: 80, y: 620, w: 1760, in: P(5, 0.68), out: END, anim: "up" });
  })();

  // ======================= SCENE 3 =======================
  (function () {
    const sc = scene(2), { P, add, tick, END, START } = sc;
    chrome(sc, 3);
    tag(sc, "Illustration", START, P(3, 0));
    const palette20 = ["#2D5BA8", "#C8433A", "#2F8F5B", "#D9921F", "#7A4FA3", "#1F9AA8", "#D2618B", "#5C6B7F", "#8DB33A", "#E07A2F",
      "#3B3F8F", "#A33B3B", "#3E7F6E", "#B8902A", "#9C6BC9", "#2C7DB8", "#B0496F", "#7C8B5A", "#C45A2B", "#4E9A49"];
    const keep = ["#2D5BA8", "#2F8F5B", "#D9921F"];
    const slot = (k) => ({ x: 30 + (k % 30) * 24, y: 70 + Math.floor(k / 30) * 120 });
    const bottles = (id) => Array.from({ length: 60 }, (_, k) => {
      const { x, y } = slot(k);
      return `<rect data-b="${id}" x="${x}" y="${y}" width="20" height="62" rx="6" fill="${palette20[Math.floor(k / 3)]}"/>
              <rect x="${x + 6}" y="${y - 10}" width="8" height="12" rx="2" fill="#5E6573"/>`;
    }).join("");
    const store = (id, name) => `
      <div class="card" style="padding:30px 30px 26px">
        <div class="h3" style="margin-bottom:6px">${name}</div>
        <svg width="780" height="300" viewBox="0 0 780 300" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="134" width="760" height="10" fill="#C9BFAE"/><rect x="10" y="254" width="760" height="10" fill="#C9BFAE"/>
          ${bottles(id)}</svg>
        <div data-label="${id}" class="body" style="font-weight:700;margin-top:8px">20 varieties · 60 bottles</div></div>`;
    add(`<div class="h2">Laundry detergent, two ways</div>`, { x: 80, y: 110, w: 1400, in: P(0, 0.05), out: P(3, 0), anim: "up" });
    add(store("A", "Store A"), { x: 80, y: 220, w: 860, in: P(0, 0.15), out: P(3, 0), anim: "left" });
    const sB = add(store("B", "Store B"), { x: 980, y: 220, w: 860, in: P(0, 0.35), out: P(3, 0), anim: "right" });
    const bRects = [...sB.querySelectorAll('[data-b="B"]')];
    const labB = sB.querySelector('[data-label="B"]');
    tick((t) => {
      const p = clamp((t - P(1, 0.12)) / 4.0);
      bRects.forEach((r, k) => {
        const local = clamp(p * 1.6 - (k / 60) * 0.6);
        r.setAttribute("fill", local > 0.5 ? keep[Math.floor(k / 20)] : palette20[Math.floor(k / 3)]);
      });
      labB.textContent = p > 0.6 ? "3 varieties · 60 bottles" : "20 varieties · 60 bottles";
    });
    add(`<div class="body"><span class="ok">✓</span> More of each variety per order<br><span class="ok">✓</span> Fewer products to stock and manage</div>`,
      { x: 980, y: 760, w: 900, in: P(1, 0.55), out: P(2, 0), anim: "up", style: { fontSize: "30px" } });
    add(`<div class="card body"><span class="x">✗</span> Your scent or brand might not be there.
        <span class="muted">But at a price you like, it’s not much of a sacrifice.</span></div>`,
      { x: 80, y: 820, w: 1760, in: P(2, 0.05), out: P(3, 0), anim: "up" });
    // what Costco describes
    add(`<div class="h2">The trade Costco describes</div>`, { x: 80, y: 120, w: 1400, in: P(3, 0.02), out: P(4, 0), anim: "up" });
    const chips = [["Limited selection", "across many categories"], ["Buys in volume", "bigger orders per item"], ["No-frills, self-service", "warehouses: less handling"]];
    chips.forEach(([a, b], i) => add(`<div class="bigchip" style="background:var(--blue-soft);height:220px;flex-direction:column">
        <div>${a}</div><div style="font-size:28px;font-weight:500;color:var(--muted);margin-top:10px">${b}</div></div>`,
      { x: 80 + i * 600, y: 260, w: 560, in: P(3, 0.12 + i * 0.14), out: P(4, 0), anim: "up" }));
    add(`<div style="text-align:center;font-size:70px;color:var(--muted)">↓</div>
        <div class="card center h3" style="margin-top:10px">Operates profitably with <span style="color:var(--green)">lower gross margins</span> than most retailers</div>`,
      { x: 260, y: 520, w: 1400, in: P(3, 0.62), out: P(4, 0), anim: "up" });
    source(sc, "Source: Costco FY2026 annual report (Form 10-K)", P(3, 0.12), P(4, 0));
    // gross margin definition
    add(`<div class="h2">Gross margin</div>`, { x: 80, y: 120, w: 1400, in: P(4, 0.02), out: P(5, 0), anim: "up" });
    add(`<div class="card" style="display:flex;align-items:center;justify-content:center;gap:28px;font-size:48px;font-weight:750">
        <span style="color:var(--blue)">Net sales</span><span>−</span><span style="color:var(--red)">Cost of merchandise</span><span>=</span><span style="color:var(--green)">Gross margin</span></div>`,
      { x: 160, y: 300, w: 1600, in: P(4, 0.08), out: P(5, 0), anim: "up" });
    add(`<div class="center"><div class="h2"><span style="color:var(--green)">Gross margin</span> <span class="x">≠</span> profit</div>
        <div class="body muted" style="margin-top:16px">You still have to run the business.</div></div>`,
      { x: 160, y: 560, w: 1600, in: P(4, 0.5), out: P(5, 0), anim: "up" });
    // pallet speed (illustration)
    tag(sc, "Illustration", P(5, 0), P(6, 0));
    add(`<div class="h2">How fast it sells</div>`, { x: 80, y: 120, w: 1400, in: P(5, 0.02), out: P(6, 0), anim: "up" });
    const lane = (y, label) => add(`<div style="position:relative;width:1760px;height:200px">
        <div style="position:absolute;left:0;top:-4px;font-size:30px;font-weight:700">${label}</div>
        <div style="position:absolute;left:150px;right:150px;top:118px;height:6px;background:var(--line);border-radius:3px"></div>
        <div style="position:absolute;left:90px;top:150px;font-size:24px;color:var(--muted)">Supplier</div>
        <div style="position:absolute;left:810px;top:150px;font-size:24px;color:var(--muted)">Warehouse floor</div>
        <div style="position:absolute;right:90px;top:150px;font-size:24px;color:var(--muted)">Checkout</div></div>`,
      { x: 80, y, w: 1760, in: P(5, 0.1), out: P(6, 0), anim: "up" });
    lane(250, "Pallet A"); lane(520, "Pallet B");
    const pA = add(pallet(110), { x: 0, y: 320, in: P(5, 0.1), out: P(6, 0), fade: 0.3 });
    const pB = add(pallet(110, "#2F8F5B"), { x: 0, y: 590, in: P(5, 0.1), out: P(6, 0), fade: 0.3 });
    const daysA = add(`<div class="body" style="font-weight:700;color:var(--red)">sits for 0 days</div>`, { x: 1100, y: 270, in: P(5, 0.25), out: P(6, 0) });
    const quickB = add(`<div class="body" style="font-weight:700;color:var(--green)">sells through quickly</div>`, { x: 1100, y: 540, in: P(5, 0.3), out: P(6, 0) });
    tick((t) => {
      const a = easeIO((t - P(5, 0.12)) / 2.0);           // A: supplier -> warehouse, then waits
      pA.style.left = (180 + a * 760) + "px";
      const days = Math.round(clamp((t - P(5, 0.25)) / 6) * 60);
      daysA.firstChild.textContent = days >= 60 ? "sits for two months" : `sits for ${days} days`;
      const b = easeIO((t - P(5, 0.12)) / 4.0);           // B: all the way through
      pB.style.left = (180 + b * 1500) + "px";
    });
    add(`<div class="card body" style="text-align:center">Faster sales → cash back sooner. <b>Costco says it often sells inventory before it has to pay for it.</b></div>`,
      { x: 160, y: 820, w: 1600, in: P(5, 0.6), out: P(6, 0), anim: "up" });
    source(sc, "Source: Costco FY2026 annual report (Form 10-K)", P(5, 0.6), P(6, 0));
    // takeaway
    add(`<div class="center"><div class="h2">Low prices aren’t all about the fee</div>
        <div style="display:flex;gap:30px;justify-content:center;margin-top:50px">
          <div class="pill" style="background:var(--blue-soft)">How it buys</div>
          <div class="pill" style="background:var(--green-soft)">How it stocks</div>
          <div class="pill" style="background:var(--red-soft)">How it sells</div></div></div>`,
      { x: 160, y: 380, w: 1600, in: P(6, 0.1), out: END, anim: "up" });
  })();

  // ======================= SCENE 4 =======================
  (function () {
    const sc = scene(3), { P, add, END, START } = sc;
    chrome(sc, 4);
    add(`<div class="card"><div class="h3">No membership fee? It would still have:</div>
        <div class="body" style="margin-top:18px;line-height:1.7"><span class="ok">✓</span> Its warehouses<br><span class="ok">✓</span> Its buying volume<br><span class="ok">✓</span> Its limited selection</div></div>`,
      { x: 80, y: 220, w: 820, in: P(0, 0.05), out: P(2, 0), anim: "left" });
    add(`<div class="card" style="background:var(--red-soft)"><div class="h3"><span class="x">✗</span> What it wouldn’t have</div>
        <div class="body" style="margin-top:18px">A separate way to get paid for offering the shopping experience</div></div>`,
      { x: 1000, y: 220, w: 840, in: P(1, 0.05), out: P(2, 0), anim: "right" });
    const step = (txt, bg) => `<div class="bigchip" style="background:${bg};width:470px;height:150px;font-size:36px">${txt}</div>`;
    const arrow = `<div style="font-size:60px;color:var(--muted);width:70px;text-align:center">→</div>`;
    add(`<div class="h2">Two ways a shopper pays</div>`, { x: 80, y: 120, w: 1400, in: P(2, 0.02), out: P(4, 0), anim: "up" });
    add(`<div style="display:flex;align-items:center">${step("Checkout", "#fff")}${arrow}${step("Buy an item", "var(--blue-soft)")}${arrow}${step("Store earns on the sale", "var(--blue-soft)")}</div>`,
      { x: 80, y: 260, w: 1760, in: P(2, 0.08), out: P(4, 0), anim: "left" });
    add(`<div class="body muted" style="font-size:30px">Love the place, browse every weekend, never buy anything → no fee for being a regular</div>`,
      { x: 90, y: 430, w: 1700, in: P(2, 0.45), out: P(3, 0), anim: "up" });
    add(`<div style="display:flex;align-items:center">${step("Membership", "#fff")}${arrow}${step("Pay for a year", "var(--green-soft)")}${arrow}
        <div class="bigchip" style="background:var(--green-soft);width:470px;height:150px;font-size:36px;outline:6px solid var(--green)">Decide later whether to renew</div></div>`,
      { x: 80, y: 520, w: 1760, in: P(3, 0.05), out: P(4, 0), anim: "left" });
    add(`<div class="body" style="font-weight:700">Part of what you pay is tied to the <span style="color:var(--green)">year</span>, not to today’s cart.</div>`,
      { x: 90, y: 720, w: 1700, in: P(3, 0.3), out: P(4, 0), anim: "up" });
    // the shortcut
    add(`<div class="card center" style="padding:60px"><div class="body muted">A tempting shortcut:</div>
        <div class="h2" style="margin-top:20px">“Almost $6 billion from memberships = almost $6 billion in pure profit”</div></div>`,
      { x: 210, y: 300, w: 1500, in: P(4, 0.05), out: P(5, 0), anim: "up" });
    add(`<div style="border:8px solid var(--red);color:var(--red);font-size:64px;font-weight:900;padding:6px 28px;border-radius:14px;transform:rotate(-8deg);letter-spacing:4px">SHORTCUT</div>`,
      { x: 1360, y: 230, in: P(4, 0.55), out: P(5, 0), anim: "pop" });
    // revenue vs net income
    add(`<div class="h2">Fee revenue ≠ profit</div><div class="source" style="font-size:26px;margin-top:8px">${FY}</div>`,
      { x: 80, y: 120, w: 1400, in: P(5, 0.02), out: END, anim: "up" });
    const bar = (label, value, w, color, note) => `
      <div style="font-size:32px;font-weight:700">${label} <span class="muted" style="font-weight:500;font-size:26px">${note}</span></div>
      <div style="display:flex;align-items:center;gap:24px;margin-top:12px">
        <div style="height:84px;width:${w}px;background:${color};border-radius:10px"></div>
        <div style="font-size:52px;font-weight:850">${value}</div></div>`;
    add(bar("Membership fee revenue", "≈ $5.9 billion", Math.round(1200 * 5.9 / 9.2), "var(--red)", "money that came in"),
      { x: 80, y: 290, w: 1700, in: P(5, 0.08), out: END, anim: "left" });
    add(bar("Net income, companywide", "≈ $9.2 billion", 1200, "var(--green)", "what remained after costs and taxes"),
      { x: 80, y: 470, w: 1700, in: P(5, 0.2), out: END, anim: "left" });
    add(`<div class="card body">Subtracting one from the other doesn’t tell you what Costco would earn without memberships. Removing the fee could change who shops, what they buy, and how Costco prices things.</div>`,
      { x: 80, y: 690, w: 1760, in: P(5, 0.45), out: P(6, 0), anim: "up" });
    add(`<div class="card body" style="background:var(--green-soft)"><b>The takeaway:</b> Costco earns money when members shop, and has another reason to make sure they come back.</div>`,
      { x: 80, y: 690, w: 1760, in: P(6, 0.05), out: END, anim: "up" });
    source(sc, "Source: Costco FY2026 annual report (Form 10-K)", P(5, 0.08), END);
  })();

  // ======================= SCENE 5 =======================
  (function () {
    const sc = scene(4), { P, add, tick, END, START } = sc;
    chrome(sc, 5);
    tag(sc, "Hypothetical", START, P(4, 0));
    add(`<div class="h1 center">What does the membership have to do for <span style="color:var(--blue)">you</span>?</div>`,
      { x: 160, y: 400, w: 1600, in: P(0, 0.05), out: P(1, 0), anim: "up" });
    add(`<div class="h2">$65 annual fee vs. $10 saved per trip</div>`, { x: 80, y: 110, w: 1500, in: P(1, 0.02), out: P(3, 0), anim: "up" });
    const receipt = (who, trips, rows, netLabel, netColor, id) => `
      <div class="receipt">
        <div style="font-size:24px;letter-spacing:3px;color:var(--amber);font-weight:800">${who} · HYPOTHETICAL</div>
        <div style="display:flex;gap:12px;margin:22px 0 10px">${Array.from({ length: 7 }, (_, k) =>
          `<div data-trip="${id}" style="width:56px;height:56px;border-radius:50%;border:4px solid var(--line);display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;color:#fff;${k >= trips ? "visibility:hidden" : ""}">${k + 1}</div>`).join("")}</div>
        <div style="font-size:24px;color:var(--muted)">trips</div><hr>
        ${rows.map(([a, b]) => `<div class="row"><span>${a}</span><span>${b}</span></div>`).join("")}<hr>
        <div class="row" data-net="${id}" style="font-weight:800;font-size:40px;color:${netColor}"><span>Net</span><span>${netLabel}</span></div></div>`;
    const rA = add(receipt("SHOPPER 1", 7, [["$10 saved per trip × 7 trips", "= $70"], ["Annual fee", "− $65"]], "$5 ahead", "var(--green)", "A"),
      { x: 120, y: 230, w: 800, in: P(1, 0.04), out: P(3, 0), anim: "left" });
    const rB = add(receipt("SHOPPER 2", 3, [["$10 saved per trip × 3 trips", "= $30"], ["Annual fee", "− $65"]], "$35 short", "var(--red)", "B"),
      { x: 1000, y: 230, w: 800, in: P(1, 0.55), out: P(3, 0), anim: "right" });
    const tA = [...rA.querySelectorAll('[data-trip="A"]')], tB = [...rB.querySelectorAll('[data-trip="B"]')];
    const nA = rA.querySelector('[data-net="A"]'), nB = rB.querySelector('[data-net="B"]');
    tick((t) => {
      const fillTrips = (arr, t0, t1, color) => arr.forEach((d, k) => {
        const on = t >= t0 + (t1 - t0) * (k / arr.length);
        d.style.background = on ? color : "transparent"; d.style.borderColor = on ? color : "var(--line)";
      });
      fillTrips(tA, P(1, 0.08), P(1, 0.28), "#2F8F5B");
      fillTrips(tB, P(1, 0.6), P(1, 0.7), "#C8433A");
      nA.style.opacity = ease((t - P(1, 0.4)) / 0.5);
      nB.style.opacity = ease((t - P(1, 0.85)) / 0.5);
    });
    add(`<div class="card body center" style="background:#FFF4DF">Imaginary math — not a claim about what the average Costco member saves.</div>`,
      { x: 160, y: 900, w: 1600, in: P(2, 0.02), out: P(3, 0), anim: "up" });
    // "things you would have bought anyway"
    add(`<div class="h2 center">“Things you would have bought anyway”</div>`, { x: 160, y: 160, w: 1600, in: P(3, 0.02), out: P(4, 0), anim: "up" });
    add(`<div class="card" style="height:440px"><div style="font-size:110px">🥖</div>
        <div class="h3" style="margin-top:10px">The bigger package goes stale</div>
        <div class="body muted" style="margin-top:12px">A lower price per ounce isn’t the whole story.</div></div>`,
      { x: 160, y: 330, w: 760, in: P(3, 0.12), out: P(4, 0), anim: "up" });
    add(`<div class="card" style="height:440px"><div style="font-size:110px">🧻 → 🪑</div>
        <div class="h3" style="margin-top:10px">In for paper towels, out with a patio set</div>
        <div class="body muted" style="margin-top:12px">Don’t count the whole trip as savings.</div></div>`,
      { x: 1000, y: 330, w: 760, in: P(3, 0.5), out: P(4, 0), anim: "up" });
    // renewal rates (real data, not hypothetical)
    add(`<div class="h2">Membership renewal rate, end of fiscal 2026</div><div class="source" style="font-size:26px;margin-top:8px">${FY}</div>`,
      { x: 80, y: 110, w: 1600, in: P(4, 0.02), out: END, anim: "up" });
    const rbar = (label, pct, color, t0) => {
      const n = add(`<div style="font-size:34px;font-weight:700">${label}</div>
        <div style="position:relative;margin-top:12px;width:1300px;height:90px;background:#E8E1D4;border-radius:12px">
          <div data-bar style="height:90px;width:0;background:${color};border-radius:12px"></div>
          <div style="position:absolute;left:1330px;top:8px;font-size:64px;font-weight:850;white-space:nowrap">${pct}%</div></div>`,
        { x: 80, y: label.startsWith("U.S.") ? 300 : 500, w: 1760, in: t0, out: END, anim: "up" });
      const b = n.querySelector("[data-bar]");
      tick((t) => { b.style.width = (1300 * pct / 100 * ease((t - t0) / 1.4)) + "px"; });
    };
    rbar("U.S. and Canada", 92.3, "var(--blue)", P(4, 0.32));
    rbar("Worldwide", 89.8, "var(--green)", P(4, 0.45));
    add(`<div class="card body">Renewal doesn’t prove households saved money. It shows a large share <b>chose to pay again</b>.</div>`,
      { x: 80, y: 760, w: 1760, in: P(4, 0.68), out: END, anim: "up" });
    source(sc, "Source: Costco FY2026 annual report (Form 10-K)", P(4, 0.02), END);
  })();

  // ======================= SCENE 6 =======================
  (function () {
    const sc = scene(5), { P, add, tick, END } = sc;
    chrome(sc, 6);
    add(`<div class="h1 center">So why does Costco charge you to shop there?</div>`,
      { x: 160, y: 400, w: 1600, in: P(0, 0.02), out: P(1, 0), anim: "up" });
    add(`<div style="display:flex;gap:40px">
        <div class="card" style="width:860px"><div class="h3" style="color:var(--blue)">The warehouse</div><div class="body">gives you a reason to pay the fee</div></div>
        <div class="card" style="width:860px"><div class="h3" style="color:var(--green)">The fee</div><div class="body">gives Costco another way to earn from shoppers who come back</div></div></div>`,
      { x: 80, y: 170, w: 1760, in: P(1, 0.05), out: P(3, 0), anim: "up" });
    const flow = ["Limited selection", "High sales volume", "Low prices", "A reason to renew"];
    const colors = ["var(--blue-soft)", "var(--blue-soft)", "var(--green-soft)", "var(--red-soft)"];
    flow.forEach((txt, i) => {
      add(`<div class="bigchip" style="background:${colors[i]};width:360px;height:200px;box-shadow:0 8px 24px rgba(0,0,0,.08)">${txt}</div>`,
        { x: 80 + i * 450, y: 560, in: P(1, 0.45 + i * 0.18), out: P(3, 0), anim: "pop" });
      if (i < 3) add(`<div style="font-size:70px;color:var(--muted)">→</div>`, { x: 455 + i * 450, y: 610, in: P(1, 0.55 + i * 0.18), out: P(3, 0) });
    });
    add(`<div class="body muted center">Membership alone: a card with no reason to carry it. &nbsp;Warehouse alone: no way to charge for a year of access.</div>`,
      { x: 80, y: 860, w: 1760, in: P(2, 0.1), out: P(3, 0), anim: "up", style: { fontSize: "30px" } });
    // 2% slice + two questions
    add(`<svg width="520" height="520" viewBox="-1.1 -1.1 2.2 2.2" xmlns="http://www.w3.org/2000/svg">
        <circle r="1" fill="#2D5BA8"/>
        <path d="M0 0 L0 -1 A1 1 0 0 1 ${Math.sin(2 * Math.PI * 0.0195).toFixed(4)} ${(-Math.cos(2 * Math.PI * 0.0195)).toFixed(4)} Z" fill="#C8433A" transform="scale(1.06)"/></svg>
        <div class="body center" style="margin-top:18px;font-weight:700"><span style="color:var(--red)">≈2%</span> membership fees</div>`,
      { x: 120, y: 230, w: 520, in: P(3, 0.02), out: P(4, 0), anim: "pop" });
    add(`<div class="card h3">“Would you buy this here today?”</div>`, { x: 760, y: 280, w: 1040, in: P(3, 0.5), out: P(4, 0), anim: "right" });
    add(`<div class="card h3" style="background:var(--green-soft)">“Would you pay to keep shopping here next year?”</div>`,
      { x: 760, y: 520, w: 1040, in: P(3, 0.72), out: P(4, 0), anim: "right" });
    // ending: same membership card + comment prompt
    add(memberCard(440), { x: 740, y: 150, in: P(4, 0.0), out: END, anim: "pop" });
    add(`<div class="center"><div class="h2">What made your membership worth renewing — or made you cancel?</div>
        <div class="body muted" style="margin-top:20px">Tell us in the comments.</div></div>`,
      { x: 160, y: 500, w: 1600, in: P(4, 0.08), out: END, anim: "up" });
    add(`<div class="card body center"><span class="muted">Next up:</span> <b>Why airlines care so much about which credit card you use</b></div>`,
      { x: 310, y: 800, w: 1300, in: P(4, 0.6), out: END, anim: "up" });
  })();
})();
