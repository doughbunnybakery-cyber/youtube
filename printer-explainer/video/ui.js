// Small builders shared by scenes (scene coordinates). Each records a manifest beat when given `beat` text.
window.UI = function (K, s, P) {
  const { A, E, beat } = s;
  const B = (t, v, txt) => { if (v) beat(t, v, txt || ""); };
  const U = {
    chip: (txt, x, y, t, o = {}) => { B(t, o.beat, txt); return A(`<div class="chip" style="${o.style || ""}">${txt}</div>`, x, y, t, { kind: o.kind || "pop", until: o.until, center: o.center }); },
    text: (cls, html, x, y, t, o = {}) => { B(t, o.beat, html.replace(/<[^>]+>/g, "")); return A(`<div class="${cls}" style="${o.style || ""}">${html}</div>`, x, y, t, { kind: o.kind || "blur", until: o.until, center: o.center }); },
    card: (html, x, y, t, o = {}) => { B(t, o.beat, html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()); return A(`<div class="card${o.dark ? " dark" : ""}" style="${o.style || ""}">${html}</div>`, x, y, t, { kind: o.kind || "drop", rot: o.rot || 0, until: o.until, center: o.center }); },
    stamp: (txt, x, y, t, o = {}) => { B(t, o.beat || "stamp", txt); K.sfx(t, "stamp", o.db || -14); K.hit(t + .04, o.amp || 9);
      return A(`<div class="stamp" style="transform:rotate(${o.rot ?? -5}deg);${o.style || ""}">${txt}</div>`, x, y, t, { kind: "slam", until: o.until, center: o.center }); },
    sticky: (txt, x, y, t, o = {}) => { B(t, o.beat || "sticky note", txt); K.sfx(t, "hit", -16);
      return A(`<div class="sticky" style="transform:rotate(${o.rot ?? 4}deg);${o.style || ""}">${txt}</div>`, x, y, t, { kind: "slam", rot: 0, until: o.until }); },
    node: (nd, x, y, t, o = {}) => { B(t, o.beat, o.txt); return s.N(nd, x, y, t, { kind: o.kind || "pop", until: o.until, rot: o.rot || 0, from: o.from, dur: o.dur }); },
    set: (x, y, w, h, t = null, o = {}) => t == null ? E(`<div class="set" style="width:${w}px;height:${h}px"></div><div class="floor" style="position:absolute;left:40px;top:${o.floor || h - 120}px;width:${w - 80}px"></div>`, x, y)
      : A(`<div class="set" style="width:${w}px;height:${h}px"></div><div class="floor" style="position:absolute;left:40px;top:${o.floor || h - 120}px;width:${w - 80}px"></div>`, x, y, t, { kind: "fade", dur: .25, until: o.until }),
    // curved arrow drawn on at t
    arrow: (x1, y1, x2, y2, t, o = {}) => {
      const col = o.color || "#FFF4DF", w = o.width || 7, b = o.bend || 0;
      const mx = (x1 + x2) / 2 + (y2 - y1) * b, my = (y1 + y2) / 2 - (x2 - x1) * b;
      const a = Math.atan2(y2 - my, x2 - mx), hl = 22 + w;
      const h1 = [x2 - hl * Math.cos(a - .5), y2 - hl * Math.sin(a - .5)], h2 = [x2 - hl * Math.cos(a + .5), y2 - hl * Math.sin(a + .5)];
      const d = E(`<svg width="10" height="10" style="overflow:visible"><path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${o.dash ? 'stroke-dasharray="2 18"' : ""}/>
        <path d="M${h1} L${x2} ${y2} L${h2}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></svg>`, 0, 0);
      const [p, h] = d.querySelectorAll("path");
      if (!o.dash) K.draw(p, t, o.dur || .5); else K.animate(p, t, { kind: "fade", dur: .3 });
      K.animate(h, t + (o.dur || .5) * .85, { kind: "fade", dur: .12 });
      if (o.until) K.animate(d, t - .01, { kind: "fade", dur: .01, until: o.until });
      return d;
    },
    ring: (x, y, w, h, t, o = {}) => { const d = E(`<svg width="${w}" height="${h}" viewBox="0 0 700 150" preserveAspectRatio="none" style="overflow:visible"><path d="M60 20 C 260 -6, 560 4, 660 40 C 712 64, 690 124, 560 136 C 380 152, 120 150, 40 120 C -6 98, 10 40, 120 18"
        fill="none" stroke="${o.color || "#67E8BB"}" stroke-width="8" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`, x, y);
      K.draw(d.querySelector("path"), t, .45); if (o.until) K.animate(d, t - .01, { kind: "fade", dur: .01, until: o.until }); return d; },
  };
  return U;
};
