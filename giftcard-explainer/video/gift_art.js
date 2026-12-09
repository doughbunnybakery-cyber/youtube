// Generic illustrations for the gift-card decision game. Fictional restaurant; no logos or real brand names.
window.ART = {
  // a $100 gift card (value text only)
  card(w = 520, o = {}) {
    const h = Math.round(w * .63);
    return `<div style="position:relative;width:${w}px;height:${h}px;border-radius:${w * .06}px;box-shadow:0 24px 40px rgba(0,0,0,.5);
      background:linear-gradient(135deg,${o.c1 || "#E0473F"},${o.c2 || "#B7302A"});overflow:hidden">
      <div style="position:absolute;right:-${w * .1}px;top:-${w * .1}px;width:${w * .5}px;height:${w * .5}px;border-radius:50%;background:rgba(255,255,255,.08)"></div>
      <div style="position:absolute;left:${w * .08}px;top:${w * .08}px;font:800 ${w * .05}px 'JetBrains Mono',monospace;letter-spacing:${w * .008}px;color:#FFE9D6">GIFT CARD</div>
      <div style="position:absolute;left:${w * .08}px;bottom:${w * .07}px;font:900 ${w * .22}px/1 Fraunces,serif;color:#FFFDF7">${o.value || "$100"}</div>
      <svg style="position:absolute;right:${w * .08}px;bottom:${w * .09}px" width="${w * .18}" height="${w * .18}" viewBox="0 0 100 100"><path d="M50 30 C40 5,10 15,30 32 M50 30 C60 5,90 15,70 32" stroke="#FFC24B" stroke-width="9" fill="none" stroke-linecap="round"/>
        <rect x="8" y="32" width="84" height="20" rx="4" fill="#FFC24B"/><rect x="16" y="52" width="68" height="40" rx="4" fill="#FFC24B" opacity=".85"/><rect x="45" y="32" width="10" height="60" fill="#B7302A"/></svg></div>`;
  },
  // price tag
  tag(text, o = {}) {
    return `<svg width="${o.w || 300}" height="${(o.w || 300) * .5}" viewBox="0 0 300 150" style="overflow:visible"><path d="M70 10 L290 10 L290 140 L70 140 L10 75 Z" fill="${o.fill || "#FFC24B"}" stroke="#23262D" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="52" cy="75" r="11" fill="#1F2B40"/><text x="178" y="100" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="74" fill="#23262D">${text}</text></svg>`;
  },
  // laptop with an email draft; inner html goes on the screen
  laptop(w = 1100, inner = "") {
    const h = Math.round(w * .62);
    return `<div style="position:relative;width:${w}px;height:${h + 60}px">
      <div style="position:absolute;left:${w * .06}px;top:0;width:${w * .88}px;height:${h}px;border-radius:26px;background:#141B28;box-shadow:0 26px 44px rgba(0,0,0,.5)">
        <div class="scr" style="position:absolute;left:22px;top:22px;right:22px;bottom:22px;border-radius:10px;background:#FFFDF7;overflow:hidden">${inner}</div></div>
      <div style="position:absolute;left:0;top:${h}px;width:${w}px;height:44px;border-radius:0 0 30px 30px;background:linear-gradient(#A9B3C4,#7D889C)"></div>
      <div style="position:absolute;left:${w * .42}px;top:${h}px;width:${w * .16}px;height:14px;border-radius:0 0 10px 10px;background:#5E687A"></div></div>`;
  },
  person(w = 150, c = "#45C486", o = {}) {
    return `<svg width="${w}" height="${w * 1.5}" viewBox="0 0 120 180"><circle cx="60" cy="40" r="30" fill="${o.skin || "#F7E8C6"}"/>
      <path d="M12 176 Q12 86 60 84 Q108 86 108 176 Z" fill="${c}"/>${o.apron ? `<path d="M40 112 L80 112 L84 176 L36 176 Z" fill="#FFFDF7" opacity=".9"/>` : ""}
      ${o.hat ? `<rect x="30" y="8" width="60" height="16" rx="6" fill="${o.hat}"/>` : ""}${o.tie ? `<path d="M56 88 L64 88 L66 130 L60 140 L54 130 Z" fill="${o.tie}"/>` : ""}</svg>`;
  },
  // round table seen from above-ish; seats filled with colours (null = empty seat)
  table(w = 240, seats = [null, null, null, null], o = {}) {
    const pos = [[50, 12], [88, 50], [50, 88], [12, 50]];
    return `<svg width="${w}" height="${w}" viewBox="0 0 100 100" style="overflow:visible">${seats.map((c, i) => `<circle cx="${pos[i][0]}" cy="${pos[i][1]}" r="11" fill="${c || "none"}" stroke="${c ? "none" : "rgba(247,232,198,.35)"}" stroke-width="2.5" stroke-dasharray="${c ? "0" : "4 3"}"/>`).join("")}
      <circle cx="50" cy="50" r="27" fill="${o.fill || "#E9DCC2"}" stroke="#B7A88A" stroke-width="2"/>${o.label ? `<text x="50" y="56" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="13" fill="#23262D">${o.label}</text>` : ""}</svg>`;
  },
  freezer(w = 300, broken = false) {
    return `<svg width="${w}" height="${w * 1.6}" viewBox="0 0 100 160" style="overflow:visible"><rect x="5" y="5" width="90" height="150" rx="8" fill="#DDE6F2" stroke="#9AA8BC" stroke-width="3"/>
      <line x1="5" y1="62" x2="95" y2="62" stroke="#9AA8BC" stroke-width="3"/><rect x="78" y="24" width="6" height="26" rx="3" fill="#7D889C"/><rect x="78" y="78" width="6" height="40" rx="3" fill="#7D889C"/>
      <text x="40" y="40" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="11" fill="#5E687A">FREEZER</text>
      ${broken ? `<path d="M20 90 L40 110 L30 118 L55 140" stroke="#E0473F" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="50" cy="40" r="0"/>` : ""}</svg>`;
  },
  drawer(w = 560) {
    return `<svg width="${w}" height="${w * .5}" viewBox="0 0 200 100" style="overflow:visible"><rect x="4" y="20" width="192" height="76" rx="6" fill="#8A6A48" stroke="#5E4630" stroke-width="3"/>
      <rect x="14" y="30" width="172" height="56" rx="4" fill="#6E5238"/><rect x="80" y="8" width="40" height="10" rx="5" fill="#C9B79A"/></svg>`;
  },
  bank(w = 760, inner = "") {
    return `<div style="width:${w}px;box-sizing:border-box;padding:34px 40px;border-radius:30px;background:#141B28;box-shadow:0 26px 44px rgba(0,0,0,.5);border:6px solid #2E3A50">
      <div style="font:800 28px 'JetBrains Mono',monospace;letter-spacing:4px;color:rgba(247,232,198,.6)">RESTAURANT · BUSINESS ACCOUNT</div>${inner}</div>`;
  },
};
