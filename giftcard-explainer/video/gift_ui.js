// Small builders shared by the scenes (scene coordinates). Every element appears at the VO time it is given.
window.UI = function (K, s) {
  const { A } = s;
  return {
    // camera shots: each [t, x, y, z] is reached AT t after a ~.9 s move; between shots the camera holds with a slow push-in
    shots: (list, end) => {
      const k = [list[0]];
      for (let i = 1; i < list.length; i++) { const p = list[i - 1], n = list[i], tm = Math.max(p[0] + .2, n[0] - .9);
        k.push([tm, p[1], p[2], p[3] + .03 * Math.min(1, (tm - p[0]) / 8)]); k.push(n); }
      const l = list[list.length - 1]; k.push([end + .1, l[1], l[2], l[3] + .03]); s.cam(k);
    },
    // receipt-style ledger box (header only); rows are added with row()
    ledger: (x, y, w, h, title, t, o = {}) => A(`<div class="ledger" style="width:${w}px;height:${h}px"><div class="hd">${title}</div>
        ${o.hyp ? `<div style="text-align:center;margin-top:10px"><span class="hyp" style="font-size:20px;padding:6px 12px;background:#FFC24B;color:#1F2B40">HYPOTHETICAL</span></div>` : ""}</div>`, x, y, t, { kind: "drop", rot: o.rot || 0 }),
    row: (x, y, w, k, v, t, o = {}) => {
      const d = A(`<div class="row" style="width:${w}px;${o.light ? "border-bottom-color:rgba(247,232,198,.3)" : ""}"><span class="k" style="font-size:${o.kf || 32}px;${o.light ? "color:rgba(247,232,198,.75)" : ""}">${k}</span><span class="v" style="font-size:${o.vf || 60}px;${o.light ? "color:#F7E8C6;" : ""}${o.style || ""}">${v}</span></div>`, x, y, t, { kind: "left" });
      K.sfx(t, o.sfx || "tick", o.db || -17); return d;
    },
    q: (x, y, mark, cls, text, t, o = {}) => A(`<div class="q" style="font-size:${o.fs || 52}px"><b class="${cls}">${mark}</b><span>${text}</span></div>`, x, y, t, { kind: "left" }),
    ans: (x, y, html, t, col = "#F7E8C6", fs = 60) => A(`<div class="hand" style="font-size:${fs}px;color:${col}">${html}</div>`, x, y, t, { kind: "pop" }),
    day: (x, y, d, t) => { K.sfx(t, "stamp", -15); return A(`<div class="daychip">${d}</div>`, x, y, t, { center: true, kind: "slam", rot: -2 }); },
    // cursor that slides in and clicks at t (button flash is done by the caller)
    cursor: (x, y, t) => {
      const c = A(`<svg width="70" height="90" viewBox="0 0 70 90"><path d="M6 4 L6 70 L22 56 L34 84 L46 78 L34 52 L56 52 Z" fill="#FFFDF7" stroke="#141B28" stroke-width="5" stroke-linejoin="round"/></svg>`, x, y, t - .8, { kind: "fly", from: [260, 200], dur: .6 });
      K.tick((tt) => { const d = tt - t; c.firstElementChild.style.transform = d > 0 && d < .25 ? "scale(.86)" : "scale(1)"; });
      K.sfx(t, "pop", -13); return c;
    },
  };
};
