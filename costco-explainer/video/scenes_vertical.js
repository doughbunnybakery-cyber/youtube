// Vertical (1080×1920) layouts for the five Shorts. Same timeline, words and labels as scenes.js,
// re-laid out for a phone screen. Content stays inside y≈180–1560 and away from the right edge
// in the lower half, clear of the Shorts UI. No captions are added.
(function () {
  const { scene, clamp, ease, easeIO } = window.ENGINE;
  const FY = "Costco FY2026, ended August 30, 2026";
  const SRC10K = "Source: Costco FY2026 annual report (Form 10-K)";
  const X = 60, W = 960;

  const cart = (w = 170, color = "#1E2533") => `
    <svg width="${w}" viewBox="0 0 170 140" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 14h26l18 82h92l16-58H40"/><circle cx="64" cy="122" r="11"/><circle cx="132" cy="122" r="11"/></svg>`;
  const pallet = (w = 120, c = "#C98A3B") => `
    <svg width="${w}" viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="8" width="42" height="34" rx="3" fill="${c}"/><rect x="62" y="8" width="42" height="34" rx="3" fill="${c}" opacity=".85"/>
      <rect x="14" y="44" width="90" height="34" rx="3" fill="${c}" opacity=".92"/>
      <rect x="6" y="80" width="108" height="8" fill="#7A5A33"/><rect x="10" y="88" width="14" height="10" fill="#7A5A33"/>
      <rect x="53" y="88" width="14" height="10" fill="#7A5A33"/><rect x="96" y="88" width="14" height="10" fill="#7A5A33"/></svg>`;
  const tag = (sc, text, a, b) => sc.add(`<div class="tag">${text}</div>`, { x: 0, y: 110, in: a, out: b, style: { right: "60px", left: "auto" } });
  const source = (sc, text, a, b, y = 1530) => sc.add(`<div class="source">${text}</div>`, { x: X, y, w: W, in: a, out: b });

  // ======================= SCENE 3 (Shorts 03 and 04) =======================
  (function () {
    const sc = scene(2), { P, add, tick, START, END } = sc;
    tag(sc, "Illustration", START, P(3, 0));
    const palette20 = ["#2D5BA8", "#C8433A", "#2F8F5B", "#D9921F", "#7A4FA3", "#1F9AA8", "#D2618B", "#5C6B7F", "#8DB33A", "#E07A2F",
      "#3B3F8F", "#A33B3B", "#3E7F6E", "#B8902A", "#9C6BC9", "#2C7DB8", "#B0496F", "#7C8B5A", "#C45A2B", "#4E9A49"];
    const keep = ["#2D5BA8", "#2F8F5B", "#D9921F"];
    const slot = (k) => ({ x: 30 + (k % 30) * 29, y: 64 + Math.floor(k / 30) * 120 });
    const bottles = (id) => Array.from({ length: 60 }, (_, k) => {
      const { x, y } = slot(k);
      return `<rect data-b="${id}" x="${x}" y="${y}" width="24" height="64" rx="7" fill="${palette20[Math.floor(k / 3)]}"/>
              <rect x="${x + 7}" y="${y - 10}" width="10" height="12" rx="2" fill="#5E6573"/>`;
    }).join("");
    const store = (id, name) => `
      <div class="card" style="padding:28px 24px 24px">
        <div class="h3" style="margin-bottom:4px">${name}</div>
        <svg width="912" height="270" viewBox="0 0 912 270" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="130" width="892" height="10" fill="#C9BFAE"/><rect x="10" y="250" width="892" height="10" fill="#C9BFAE"/>
          ${bottles(id)}</svg>
        <div data-label="${id}" class="body" style="font-weight:700;margin-top:6px">20 varieties · 60 bottles</div></div>`;
    add(`<div class="h2">Laundry detergent,<br>two ways</div>`, { x: X, y: 200, w: W, in: P(0, 0.02), out: P(3, 0), anim: "up" });
    add(store("A", "Store A"), { x: X, y: 400, w: W, in: P(0, 0.12), out: P(3, 0), anim: "up" });
    const sB = add(store("B", "Store B"), { x: X, y: 860, w: W, in: P(0, 0.3), out: P(3, 0), anim: "up" });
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
      { x: X, y: 1340, w: W, in: P(1, 0.55), out: P(2, 0), anim: "up" });
    add(`<div class="card body"><span class="x">✗</span> Your scent or brand might not be there.
        <span class="muted">But at a price you like, it’s not much of a sacrifice.</span></div>`,
      { x: X, y: 1330, w: W, in: P(2, 0.05), out: P(3, 0), anim: "up" });

    // pallet speed
    tag(sc, "Illustration", P(5, 0), P(6, 0));
    add(`<div class="h2">How fast it sells</div>`, { x: X, y: 200, w: W, in: P(5, 0.02), out: P(6, 0), anim: "up" });
    const lane = (y, label) => add(`<div style="position:relative;width:${W}px;height:220px">
        <div style="position:absolute;left:0;top:0;font-size:38px;font-weight:750">${label}</div>
        <div style="position:absolute;left:40px;right:40px;top:170px;height:6px;background:var(--line);border-radius:3px"></div>
        <div style="position:absolute;left:0;top:190px;font-size:28px;color:var(--muted)">Supplier</div>
        <div style="position:absolute;left:340px;top:190px;font-size:28px;color:var(--muted)">Warehouse floor</div>
        <div style="position:absolute;right:0;top:190px;font-size:28px;color:var(--muted)">Checkout</div></div>`,
      { x: X, y, w: W, in: P(5, 0.08), out: P(6, 0), anim: "up" });
    lane(380, "Pallet A"); lane(760, "Pallet B");
    const pA = add(pallet(120), { x: 0, y: 455, in: P(5, 0.08), out: P(6, 0), fade: 0.3 });
    const pB = add(pallet(120, "#2F8F5B"), { x: 0, y: 835, in: P(5, 0.08), out: P(6, 0), fade: 0.3 });
    const daysA = add(`<div class="body" style="font-weight:750;color:var(--red)">sits for 0 days</div>`, { x: 470, y: 380, in: P(5, 0.25), out: P(6, 0) });
    add(`<div class="body" style="font-weight:750;color:var(--green)">sells through quickly</div>`, { x: 470, y: 760, in: P(5, 0.3), out: P(6, 0) });
    tick((t) => {
      const a = easeIO((t - P(5, 0.12)) / 2.0);
      pA.style.left = (70 + a * 400) + "px";
      const days = Math.round(clamp((t - P(5, 0.25)) / 6) * 60);
      daysA.firstChild.textContent = days >= 60 ? "sits for two months" : `sits for ${days} days`;
      const b = easeIO((t - P(5, 0.12)) / 4.0);
      pB.style.left = (70 + b * 820) + "px";
    });
    add(`<div class="card body">Faster sales → cash back sooner.<br><br><b>Costco says it often sells inventory before it has to pay for it.</b></div>`,
      { x: X, y: 1110, w: W, in: P(5, 0.6), out: P(6, 0), anim: "up" });
    source(sc, SRC10K, P(5, 0.6), P(6, 0));
  })();

  // ======================= SCENE 4 (Short 02) =======================
  (function () {
    const sc = scene(3), { P, add, END } = sc;
    add(`<div class="card center" style="padding:60px 50px"><div class="body muted">A tempting shortcut:</div>
        <div class="h2" style="margin-top:24px">“Almost $6 billion from memberships = almost $6 billion in pure profit”</div></div>`,
      { x: X, y: 620, w: W, in: P(4, 0.05), out: P(5, 0), anim: "up" });
    add(`<div style="border:8px solid var(--red);color:var(--red);font-size:64px;font-weight:900;padding:6px 28px;border-radius:14px;transform:rotate(-8deg);letter-spacing:4px">SHORTCUT</div>`,
      { x: 500, y: 520, in: P(4, 0.55), out: P(5, 0), anim: "pop" });
    add(`<div class="h2">Fee revenue ≠ profit</div><div class="source" style="margin-top:10px">${FY}</div>`,
      { x: X, y: 200, w: W, in: P(5, 0.02), out: END, anim: "up" });
    const bar = (label, note, value, w, color) => `
      <div style="font-size:40px;font-weight:750">${label}</div>
      <div class="muted" style="font-size:30px;margin-top:4px">${note}</div>
      <div style="height:96px;width:${w}px;background:${color};border-radius:12px;margin-top:16px"></div>
      <div style="font-size:64px;font-weight:850;margin-top:10px">${value}</div>`;
    add(bar("Membership fee revenue", "money that came in", "≈ $5.9 billion", Math.round(900 * 5.9 / 9.2), "var(--red)"),
      { x: X, y: 400, w: W, in: P(5, 0.08), out: END, anim: "left" });
    add(bar("Net income, companywide", "what remained after costs and taxes", "≈ $9.2 billion", 900, "var(--green)"),
      { x: X, y: 760, w: W, in: P(5, 0.2), out: END, anim: "left" });
    add(`<div class="card body">Subtracting one from the other doesn’t tell you what Costco would earn without memberships. Removing the fee could change who shops, what they buy, and how Costco prices things.</div>`,
      { x: X, y: 1130, w: W, in: P(5, 0.45), out: P(6, 0), anim: "up" });
    add(`<div class="card body" style="background:var(--green-soft)"><b>The takeaway:</b> Costco earns money when members shop, and has another reason to make sure they come back.</div>`,
      { x: X, y: 1130, w: W, in: P(6, 0.05), out: END, anim: "up" });
    source(sc, SRC10K, P(5, 0.08), END, 1540);
  })();

  // ======================= SCENE 5 (Short 01) =======================
  (function () {
    const sc = scene(4), { P, add, tick, START } = sc;
    tag(sc, "Hypothetical", START, P(4, 0));
    add(`<div class="h1 center">What does the membership have to do for <span style="color:var(--blue)">you</span>?</div>`,
      { x: X, y: 760, w: W, in: P(0, 0.05), out: P(1, 0), anim: "up" });
    add(`<div class="h2">$65 annual fee vs.<br>$10 saved per trip</div>`, { x: X, y: 200, w: W, in: P(1, 0.02), out: P(3, 0), anim: "up" });
    const receipt = (who, trips, rows, netLabel, netColor, id) => `
      <div class="receipt" style="padding:34px 40px">
        <div style="font-size:28px;letter-spacing:3px;color:var(--amber);font-weight:800">${who} · HYPOTHETICAL</div>
        <div style="display:flex;gap:14px;margin:20px 0 6px">${Array.from({ length: 7 }, (_, k) =>
          `<div data-trip="${id}" style="width:64px;height:64px;border-radius:50%;border:4px solid var(--line);display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800;color:#fff;${k >= trips ? "visibility:hidden" : ""}">${k + 1}</div>`).join("")}</div>
        <div style="font-size:26px;color:var(--muted)">trips</div><hr>
        ${rows.map(([a, b]) => `<div class="row" style="font-size:34px"><span>${a}</span><span>${b}</span></div>`).join("")}<hr>
        <div class="row" data-net="${id}" style="font-weight:800;font-size:44px;color:${netColor}"><span>Net</span><span>${netLabel}</span></div></div>`;
    const rA = add(receipt("SHOPPER 1", 7, [["$10 saved per trip × 7 trips", "= $70"], ["Annual fee", "− $65"]], "$5 ahead", "var(--green)", "A"),
      { x: X, y: 400, w: W, in: P(1, 0.04), out: P(3, 0), anim: "up" });
    const rB = add(receipt("SHOPPER 2", 3, [["$10 saved per trip × 3 trips", "= $30"], ["Annual fee", "− $65"]], "$35 short", "var(--red)", "B"),
      { x: X, y: 905, w: W, in: P(1, 0.55), out: P(3, 0), anim: "up" });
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
      { x: X, y: 1400, w: W, in: P(2, 0.02), out: P(3, 0), anim: "up" });
  })();

  // ======================= SCENE 6 (Short 05) =======================
  (function () {
    const sc = scene(5), { P, add } = sc;
    add(`<div class="h1 center">So why does Costco charge you to shop there?</div>`,
      { x: X, y: 700, w: W, in: P(0, 0.02), out: P(1, 0), anim: "up" });
    add(`<div class="card"><div class="h3" style="color:var(--blue)">The warehouse</div><div class="body">gives you a reason to pay the fee</div></div>`,
      { x: X, y: 190, w: W, in: P(1, 0.03), out: P(3, 0), anim: "up" });
    add(`<div class="card"><div class="h3" style="color:var(--green)">The fee</div><div class="body">gives Costco another way to earn from shoppers who come back</div></div>`,
      { x: X, y: 420, w: W, in: P(1, 0.25), out: P(3, 0), anim: "up" });
    const flow = ["Limited selection", "High sales volume", "Low prices", "A reason to renew"];
    const colors = ["var(--blue-soft)", "var(--blue-soft)", "var(--green-soft)", "var(--red-soft)"];
    flow.forEach((txt, i) => {
      add(`<div class="bigchip" style="background:${colors[i]};width:640px;height:118px;font-size:42px;box-shadow:0 8px 24px rgba(0,0,0,.08)">${txt}</div>`,
        { x: 220, y: 720 + i * 170, in: P(1, 0.45 + i * 0.18), out: P(3, 0), anim: "pop" });
      if (i < 3) add(`<div style="font-size:48px;color:var(--muted);text-align:center;width:640px">↓</div>`,
        { x: 220, y: 838 + i * 170, in: P(1, 0.55 + i * 0.18), out: P(3, 0) });
    });
    add(`<div class="body muted center" style="font-size:34px">Membership alone: a card with no reason to carry it.<br>Warehouse alone: no way to charge for a year of access.</div>`,
      { x: X, y: 1420, w: W, in: P(2, 0.1), out: P(3, 0), anim: "up" });
    add(`<div style="display:flex;flex-direction:column;align-items:center">
        <svg width="440" height="440" viewBox="-1.1 -1.1 2.2 2.2" xmlns="http://www.w3.org/2000/svg">
        <circle r="1" fill="#2D5BA8"/>
        <path d="M0 0 L0 -1 A1 1 0 0 1 ${Math.sin(2 * Math.PI * 0.0195).toFixed(4)} ${(-Math.cos(2 * Math.PI * 0.0195)).toFixed(4)} Z" fill="#C8433A" transform="scale(1.06)"/></svg>
        <div class="body center" style="margin-top:18px;font-weight:700"><span style="color:var(--red)">≈2%</span> membership fees</div></div>`,
      { x: X, y: 200, w: W, in: P(3, 0.02), out: P(4, 0), anim: "pop" });
    add(`<div class="card h3">“Would you buy this here today?”</div>`, { x: X, y: 850, w: W, in: P(3, 0.5), out: P(4, 0), anim: "up" });
    add(`<div class="card h3" style="background:var(--green-soft)">“Would you pay to keep shopping here next year?”</div>`,
      { x: X, y: 1080, w: W, in: P(3, 0.72), out: P(4, 0), anim: "up" });
  })();
})();
