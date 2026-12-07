// Scene helpers for the airline explainer (16:9 receipt world, kit16.js).
// Cue times come from the real voiceover: T(phrase) = start of that phrase in this scene's VO (timing/timeline.json).
(function () {
  const norm = (s) => s.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9$.]/g, "").replace(/\.$/, "");
  const tokens = (n) => TL.scenes[n - 1].words.flatMap((w) => {
    const parts = w.w.split("—"), d = (w.e - w.s) / parts.length;
    return parts.map((p, i) => ({ w: norm(p).replace(/\./g, ""), s: w.s + d * i, e: w.s + d * (i + 1) }));
  });
  window.Common = function (K) {
    const CAM = [];
    function scene(n, ox, oy) {
      const W = tokens(n), S = TL.scenes[n - 1];
      const root = K.el("", ox, oy);
      function find(phrase, k = 0) {
        const p = phrase.split(/\s+/).map((x) => norm(x).replace(/\./g, ""));
        let hit = 0;
        for (let i = 0; i <= W.length - p.length; i++)
          if (p.every((x, j) => W[i + j].w === x) && hit++ === k) return [W[i].s, W[i + p.length - 1].e];
        throw new Error(`scene ${n}: phrase not found: "${phrase}" #${k}`);
      }
      const T = (p, k) => find(p, k)[0], Te = (p, k) => find(p, k)[1];
      const A = (h, x, y, t, o = {}) => K.anno(h, x, y, t, { parent: root, ...o });
      const E = (h, x, y, o = {}) => K.el(h, x, y, { parent: root, ...o });
      // Curved arrow (x1,y1)->(x2,y2) drawn on at t; bend > 0 bows to the left of travel direction.
      function arrow(x1, y1, x2, y2, t, o = {}) {
        const col = o.color || "#F7E8C6", w = o.width || 7, b = o.bend || 0;
        const mx = (x1 + x2) / 2 + (y2 - y1) * b, my = (y1 + y2) / 2 - (x2 - x1) * b;
        const a = Math.atan2(y2 - my, x2 - mx), hl = 24 + w;
        const h1 = [x2 - hl * Math.cos(a - .5), y2 - hl * Math.sin(a - .5)], h2 = [x2 - hl * Math.cos(a + .5), y2 - hl * Math.sin(a + .5)];
        const d = E(`<svg width="10" height="10" style="overflow:visible"><path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>
          <path d="M${h1} L${x2} ${y2} L${h2}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></svg>`, 0, 0);
        const [p, h] = d.querySelectorAll("path");
        K.draw(p, t, o.dur || .5); K.animate(h, t + (o.dur || .5) * .85, { kind: "fade", dur: .12 });
        if (o.until) K.animate(d, t - .01, { kind: "fade", dur: .01, until: o.until });
        return d;
      }
      function loop(x, y, w, h, color, t, o = {}) {
        const d = E(`<svg width="${w}" height="${h}" viewBox="0 0 700 150" preserveAspectRatio="none" style="overflow:visible"><path d="M60 20 C 260 -6, 560 4, 660 40 C 712 64, 690 124, 560 136 C 380 152, 120 150, 40 120 C -6 98, 10 40, 120 18"
          fill="none" stroke="${color}" stroke-width="${o.width || 8}" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`, x, y);
        K.draw(d.querySelector("path"), t, .45);
        if (o.until) K.animate(d, t - .01, { kind: "fade", dur: .01, until: o.until });
        return d;
      }
      // Camera shots: each key is "be here by t". The camera holds (with a slow push-in) until it has to move.
      const cam = (keys, move = window.DRAMA_MOVE || .8) => keys.forEach(([t, x, y, z], i) => {
        if (i > 0) { const [pt, px, py, pz] = keys[i - 1]; if (t - move > pt + .05) CAM.push([t - move, px + ox, py + oy, pz * 1.02]); }
        CAM.push([t, x + ox, y + oy, z]); });
      return { n, S, start: S.start, end: S.start + S.dur, root, T, Te, A, E, arrow, loop, cam, ox, oy };
    }
    return { scene, CAM, finish: () => K.cam(CAM.sort((a, b) => a[0] - b[0])) };
  };
})();
