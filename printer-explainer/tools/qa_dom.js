// DOM-level QA on the page (wide, or ?v=1 for given clip windows):
//  - caption box vs visible content (receipts, faces, charts, text) overlap, at every caption phrase
//  - vertical safe zones: captions/hook/key text and faces out of the bottom 25% and right 15%
//  - text overflow: visible text running outside the frame while the camera holds
//  - character proportions (wide vs vertical), fonts loaded
// Usage: node tools/qa_dom.js w | node tools/qa_dom.js v a0,b0;a1,b1;...   -> JSON on stdout
const { chromium } = require("playwright"); const path = require("path");
(async () => {
  const V = process.argv[2] === "v", wins = V ? process.argv[3].split(";").map((x) => x.split(",").map(Number)) : null;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: V ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 } });
  await p.goto("file://" + path.resolve(__dirname, "../video/printer.html") + (V ? "?v=1&hook=HOOK%20TEXT%20HERE" : ""));
  await p.evaluate(() => document.fonts.ready);
  const res = await p.evaluate(({ V, wins }) => {
    const FW = V ? 1080 : 1920, FH = V ? 1920 : 1080;
    const fr = document.getElementById("frame").getBoundingClientRect();
    const vis = (el) => { for (let e = el; e && e.id !== "world"; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) < .05) return false; } return true; };
    const R = (el) => { const r = el.getBoundingClientRect(); return { x: r.left - fr.left, y: r.top - fr.top, w: r.width, h: r.height }; };
    const inter = (a, c) => Math.max(0, Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x)) * Math.max(0, Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y));
    // "content" = leaves that carry text, receipts, character svgs, svg charts, cards (not set panels / floors / grid)
    const content = () => [...document.querySelectorAll("#world .abs > *")].filter((e) => !e.classList.contains("set") && !e.classList.contains("floor") && vis(e))
      .map((e) => ({ e, r: R(e), kind: e.classList.contains("rcpt") ? "receipt" : e.querySelector && e.querySelector("[data-ex]") ? "character" : (e.textContent || "").trim() ? "text" : "graphic" }))
      .filter((o) => o.r.w > 4 && o.r.h > 4 && o.r.w < FW * 1.5);
    const camT = (window.CAMK || []).map((k) => k[0]);
    const moving = (t) => camT.some((k) => Math.abs(k - t) < 1.0);
    const out = { capOverlap: [], capZone: [], overflow: [], vZone: [], fonts: {}, chars: [] };
    out.fonts = { inter: document.fonts.check("800 40px Inter"), mono: document.fonts.check("600 30px 'JetBrains Mono'"),
      loaded: [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family) };
    const times = CAP.map((c) => (c.s + Math.min(c.e, c.hold)) / 2).filter((t) => !wins || wins.some(([a, z]) => t >= a && t <= z));
    for (const t of times) {
      seek(t); const cap = document.querySelector("#cap .ph"); if (!cap) continue;
      const cr = R(cap);
      if (V && (cr.y + cr.h > FH * .75 || cr.x + cr.w > FW * .85 || cr.x < 0)) out.capZone.push({ t, cr });
      if (!V && (cr.y + cr.h > FH || cr.x < 0 || cr.x + cr.w > FW)) out.capZone.push({ t, cr });
      for (const o of content()) { const a = inter(cr, o.r); if (a > 200) out.capOverlap.push({ t: +t.toFixed(2), kind: o.kind, text: (o.e.textContent || "").trim().slice(0, 40), area: Math.round(a) }); }
      if (V) { const hk = document.getElementById("hook"); if (hk) { const hr = R(hk.firstElementChild); if (hr.y < 60 || hr.y + hr.h > FH * .75 || hr.x + hr.w > FW * .85 + 1) out.vZone.push({ t, what: "hook", hr }); } }
    }
    // overflow + vertical zones, sampled every 0.5 s while the camera holds
    const T0 = wins ? Math.min(...wins.map((w) => w[0])) : 0, T1 = wins ? Math.max(...wins.map((w) => w[1])) : TL.total;
    for (let t = T0; t <= T1; t += .5) {
      if (wins && !wins.some(([a, z]) => t >= a && t <= z)) continue;
      if (moving(t)) continue; seek(t);
      for (const o of content()) {
        if (o.kind === "graphic") continue;
        const r = o.r, onscreen = r.x < FW && r.x + r.w > 0 && r.y < FH && r.y + r.h > 0;
        if (!onscreen) continue;
        if (r.x < -2 || r.x + r.w > FW + 2 || r.y < -2 || r.y + r.h > FH + 2) out.overflow.push({ t: +t.toFixed(1), kind: o.kind, text: (o.e.textContent || "").trim().slice(0, 40), r: [Math.round(r.x), Math.round(r.y), Math.round(r.w), Math.round(r.h)] });
        if (V && (r.y + r.h > FH * .75 + 2 || r.x + r.w > FW * .85 + 2)) out.vZone.push({ t: +t.toFixed(1), kind: o.kind, text: (o.e.textContent || "").trim().slice(0, 40), r: [Math.round(r.x), Math.round(r.y), Math.round(r.w), Math.round(r.h)] });
      }
    }
    out.chars = [...document.querySelectorAll("#world svg")].filter((s) => s.querySelector("[data-ex]")).slice(0, 40).map((s) => { const w = s.parentElement.parentElement; return [w.style.width, w.style.height]; });
    return out;
  }, { V, wins });
  // dedupe by text
  const dd = (a) => { const m = new Map(); for (const o of a) { const k = o.kind + "|" + (o.text || o.what || ""); if (!m.has(k)) m.set(k, { ...o, n: 0 }); m.get(k).n++; } return [...m.values()]; };
  res.capOverlap = dd(res.capOverlap); res.overflow = dd(res.overflow); res.vZone = dd(res.vZone);
  res.chars = [...new Set(res.chars.map((c) => c.join("x")))];
  process.stdout.write(JSON.stringify(res, null, 1)); await b.close();
})();
