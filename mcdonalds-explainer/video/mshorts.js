// Shared effects for the McDonald's Shorts: radial speed lines and a coin burst (world space), an X mark,
// and pinned overlays that stay in the frame (not in the world) for a time range.
window.MS = function (K) {
  const { el, tick, clamp, out } = K;
  function speed(cx, cy, at, col = "#F7E8C6", n = 28) {
    const d = el(`<svg width="1600" height="1600" viewBox="-800 -800 1600 1600" style="overflow:visible">${Array.from({ length: n }, (_, k) => {
      const a = k / n * Math.PI * 2 + (k % 3) * .05, r0 = 330 + (k * 53) % 90, r1 = r0 + 260 + (k * 97) % 220;
      return `<line x1="${Math.cos(a) * r0}" y1="${Math.sin(a) * r0}" x2="${Math.cos(a) * r1}" y2="${Math.sin(a) * r1}" stroke="${col}" stroke-width="${6 + k % 3 * 3}" stroke-linecap="round"/>`; }).join("")}</svg>`, cx - 800, cy - 800);
    const g = d.firstElementChild; d.style.opacity = 0;
    tick((t) => { const p = (t - at) / .5; d.style.opacity = p < 0 || p > 1 ? 0 : (1 - p) * .85; g.style.transform = `scale(${.7 + .7 * out(p)})`; g.style.transformOrigin = "800px 800px"; });
  }
  function burst(cx, cy, at, n = 14, col = "#FFC24B") {
    for (let k = 0; k < n; k++) {
      const a = -Math.PI / 2 + (k / (n - 1) - .5) * 2.6, sp = 380 + (k * 131) % 260, sz = 22 + (k * 7) % 18;
      const c = el(`<div style="width:${sz}px;height:${sz}px;border-radius:50%;background:${col};box-shadow:0 0 18px ${col}"></div>`, cx, cy);
      tick((t) => { const d = t - at; if (d < 0 || d > 1.1) { c.style.opacity = 0; return; }
        c.style.opacity = 1 - clamp((d - .6) / .5);
        c.style.transform = `translate(${Math.cos(a) * sp * d}px, ${Math.sin(a) * sp * d + 900 * d * d}px) scale(${1 - .5 * d})`; });
    }
  }
  const xmark = (w) => `<svg width="${w}" height="${w}" viewBox="0 0 100 100" style="overflow:visible"><path d="M10 10 L90 90 M90 10 L10 90" stroke="#E0473F" stroke-width="12" stroke-linecap="round"/></svg>`;
  // an overlay fixed to the frame (above the world), visible from t0 to t1
  function pin(html, cls, t0 = -1e9, t1 = 1e9) {
    const d = document.createElement("div"); d.className = cls; d.innerHTML = html;
    document.getElementById("frame").insertBefore(d, document.getElementById("lamp"));
    tick((t) => { d.style.opacity = clamp((t - t0) / .3) * (1 - clamp((t - t1) / .3)); });
    return d;
  }
  return { speed, burst, xmark, pin };
};
