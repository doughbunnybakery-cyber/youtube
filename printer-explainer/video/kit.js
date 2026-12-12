// Aspect-agnostic (W x H) version of the 16:9 camera kit (costco-explainer/video/kit.js), same "receipt world": a dark grid
// mat the camera travels across, objects living on it, motion blur on fast camera moves.
// Every visual is a pure function of t (seconds in the long-form draft). Pages call Kit() once,
// build their world, then the kit installs window.seek(t) and window.SFX (mixed by tools/render_short.js).
(function () {
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const io = (x) => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const out = (x) => 1 - Math.pow(1 - clamp(x), 3);
  const back = (x, c = 1.9) => { x = clamp(x); return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };

  window.Kit = function (opt) {
    const W = opt.W || 1920, H = opt.H || 1080;
    const frame = document.getElementById("frame");
    frame.insertAdjacentHTML("beforeend", `<div id="mat"></div><div id="world"></div><div id="lamp"></div>
      <svg id="grain" width="${W}" height="${H}"><filter id="gf" x="0" y="0" width="100%" height="100%">
      <feTurbulence id="turb" type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="1"/>
      <feColorMatrix type="saturate" values="0"/></filter><rect width="${W}" height="${H}" filter="url(#gf)"/></svg><div id="vig"></div>`);
    const world = document.getElementById("world"), mat = document.getElementById("mat"), lamp = document.getElementById("lamp"), turb = document.getElementById("turb");
    const ticks = [], anims = [], hits = [], punches = [], flashes = [], SFX = (window.SFX = []);
    let keys = [[0, W / 2, H / 2, 1]], sweeps = [], blurMax = 12;
    // opt-in drama (video/drama.js): zoom punches, flashes, speed lines, quicker camera moves
    const flashEl = document.createElement("div"); flashEl.style.cssText = "position:absolute;inset:0;pointer-events:none;opacity:0";
    frame.insertBefore(flashEl, lamp);
    const punch = (t, amt = .08, dur = .12) => punches.push([t, amt, dur]), flash = (t, c = "#fff", amt = .6, dur = .09) => flashes.push([t, c, amt, dur]);
    const D = opt.drama ? Drama({ frame, W, H, hits, anims, SFX, punch, flash, keys: () => keys }, opt.drama) : null;
    if (D) { window.DRAMA_MOVE = .5 + .3 * (1 - opt.drama); blurMax = 12 + 6 * opt.drama; }

    function el(html, x, y, o = {}) {
      const d = document.createElement("div"); d.className = "abs";
      d.style.left = x + "px"; d.style.top = y + "px"; d.innerHTML = html;
      (o.parent || world).appendChild(d);
      if (o.center) { d._cx = x; d._center = true; }
      return d;
    }
    // Annotation: appears at `at` with an entrance kind; leaves at `until` (blur up).
    function anno(html, x, y, at, o = {}) { return animate(el(html, x, y, o), at, o); }
    function animate(node, at, o = {}) {
      node.style.opacity = 0;
      anims.push({ node, at, until: o.until ?? 1e9, kind: o.kind || "blur", rot: o.rot || 0, dur: o.dur || .45, from: o.from });
      return node;
    }
    function draw(path, at, dur = .45) { path.setAttribute("pathLength", 1); path.style.strokeDasharray = 1;
      ticks.push((t) => { path.style.strokeDashoffset = 1 - out((t - at) / dur); path.style.opacity = t >= at ? 1 : 0; }); }
    function count(node, at, dur, from, to, fmt) { ticks.push((t) => { node.textContent = fmt(from + (to - from) * out((t - at) / dur)); }); }
    // Hand-drawn marker loop around a w x h box at (x, y).
    function loop(x, y, w, h, color, at) {
      const d = el(`<svg width="${w}" height="${h}" viewBox="0 0 700 150" preserveAspectRatio="none" style="overflow:visible"><path d="M60 20 C 260 -6, 560 4, 660 40 C 712 64, 690 124, 560 136 C 380 152, 120 150, 40 120 C -6 98, 10 40, 120 18"
        fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`, x, y);
      draw(d.querySelector("path"), at, .45); return d;
    }
    function sfx(t, name, db) { SFX.push({ t, name, db }); }
    // fx=2 zoom pulses, built once from the page's beats: attack 0.2 s (overshoot), settle, release before the next beat
    let FXP = null;
    function fxZoom(t) {
      if (!FXP) {
        const bt = (window.BEATS || []).filter((b) => !b.auto).map((b) => b.t).sort((a, b) => a - b).filter((b, i, l) => !i || b - l[i - 1] > .35);
        FXP = bt.map((b, i) => {
          const nx = i + 1 < bt.length ? bt[i + 1] : b + 4, gap = nx - b;
          let best = null, bd = .25;
          for (const a of anims) { const d = Math.abs(a.at - b); if (d < bd && a.node.offsetParent) { bd = d; best = a.node; } }
          let wx, wy; if (best) { let n = best, ox = 0, oy = 0; while (n && n !== world) { ox += n.offsetLeft; oy += n.offsetTop; n = n.offsetParent; }
            if (n === world) { wx = ox + best.offsetWidth / 2; wy = oy + best.offsetHeight / 2; } }
          return { b, nx, amp: gap < 1.2 ? .55 : 1, wx, wy, ew: best ? best.offsetWidth : 0, eh: best ? best.offsetHeight : 0 };
        });
      }
      const p = FXP.find((q) => t >= q.b && t < q.nx); if (!p) return null;
      const q = t - p.b, rel = clamp((p.nx - .05 - t) / .3);
      const env = (q < .2 ? back(q / .2, 2.2) * .16 : .07 + .09 * Math.exp(-(q - .2) / .25)) * p.amp * rel;
      return { m: 1 + env, wx: p.wx, wy: p.wy, ew: p.ew, eh: p.eh };
    }
    function camAt(t) {
      if (t <= keys[0][0]) return keys[0].slice(1);
      for (let i = 0; i < keys.length - 1; i++) {
        const [a, ...p] = keys[i], [b, ...q] = keys[i + 1];
        if (t <= b) { const f = io((t - a) / (b - a)); return p.map((v, j) => v + (q[j] - v) * f); }
      }
      return keys[keys.length - 1].slice(1);
    }

    window.seek = function (t) {
      if (D) D.seek(t);
      for (const f of ticks) f(t);
      // Shorts window (?win=a,b): if the camera is already moving at the clip's end, hold it where it last stood still
      if (window.CAMWIN && window.CAMHOLD === undefined) { const b = window.CAMWIN[1], sp = (u) => { const [p, q, r] = camAt(u), [p2, q2, r2] = camAt(u - 1 / 30); return Math.hypot(p - p2, q - q2) * r + Math.abs(r - r2) * 900; };
        let m = b; while (m > b - 3 && sp(m) > 1.5) m -= 1 / 30; window.CAMHOLD = m < b ? m : 1e9; }
      const ct = Math.min(t, window.CAMHOLD ?? 1e9);
      let [x, y, z] = camAt(ct); const [x2, y2, z2] = camAt(ct - 1 / 30);
      const v = Math.hypot(x - x2, y - y2) * z + Math.abs(z - z2) * 900;
      for (const [h, amt, dur] of punches) { const d = t - h; if (d > 0 && d < dur * 4) z *= 1 + amt * (d < .05 ? d / .05 : Math.exp(-(d - .05) / dur)); }
      let sx = 0, sy = 0;
      for (const [h, amp] of hits) { const d = t - h; if (d > 0 && d < .5) { sx += Math.sin(d * 75) * amp * (1 - d / .5); sy += Math.cos(d * 61) * amp * .6 * (1 - d / .5); } }
      let tx = W / 2 - x * z + sx, ty = H / 2 - y * z + sy;
      // experiment (?fx=2): a punch-in on every visual beat, toward the element that just appeared
      if (window.FX >= 2) { const zf = fxZoom(t); if (zf) {
        // bounding box of everything on screen now (screen px, before the zoom)
        let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
        for (const a of anims) { if (t < a.at || t > a.until + .35) continue;
          if (!a.wr) { let n = a.node, ox = 0, oy = 0; while (n && n !== world) { ox += n.offsetLeft; oy += n.offsetTop; n = n.offsetParent; }
            a.wr = n === world ? [ox, oy, a.node.offsetWidth, a.node.offsetHeight] : [0, 0, 0, 0]; a.po = ox - a.node.offsetLeft; }
          if (a.node._center && a.wr[2]) a.wr[0] = a.po + a.node._cx - a.node.offsetWidth / 2;
          const [wx, wy, ww, wh] = a.wr; if (!ww) continue;
          const sx0 = tx + wx * z, sx1 = sx0 + ww * z, sy0 = ty + wy * z, sy1 = sy0 + wh * z;
          if (sx1 < 0 || sx0 > W || sy1 < 0 || sy0 > H) continue;
          x0 = Math.min(x0, sx0); x1 = Math.max(x1, sx1); y0 = Math.min(y0, sy0); y1 = Math.max(y1, sy1); }
        let px = W / 2, py = H / 2;
        if (x1 > x0) { px = (x0 + x1) / 2; py = (y0 + y1) / 2; }
        if (zf.wx !== undefined) { px = (px + tx + zf.wx * z) / 2; py = (py + ty + zf.wy * z) / 2; }
        // limits: left 3%, right 85% (Shorts safe zone), top under the hook, bottom above the captions; never worse than now
        const L0 = Math.min(x0, W * .03), R0 = Math.max(x1, W * .85), T0 = Math.min(y0, H * .15), B0 = Math.max(y1, H * .6);
        let m = zf.m;
        if (x1 > x0) {
          if (x0 < px) m = Math.min(m, (px - L0) / (px - x0)); if (x1 > px) m = Math.min(m, (R0 - px) / (x1 - px));
          if (y0 < py) m = Math.min(m, (py - T0) / (py - y0)); if (y1 > py) m = Math.min(m, (B0 - py) / (y1 - py)); }
        m = Math.max(1, m);
        tx = px - (px - tx) * m; ty = py - (py - ty) * m; z *= m; } }
      world.style.transform = `translate(${tx}px, ${ty}px) scale(${z})`;
      const g1 = 400 * z, g2 = 80 * z;
      mat.style.backgroundSize = `${g1}px ${g1}px, ${g1}px ${g1}px, ${g2}px ${g2}px, ${g2}px ${g2}px, 100% 100%`;
      mat.style.backgroundPosition = `${tx}px ${ty}px, ${tx}px ${ty}px, ${tx}px ${ty}px, ${tx}px ${ty}px, 0 0`;
      mat.style.filter = world.style.filter;
      if (window.BGCAM) window.BGCAM(tx, ty, z);
      world.style.filter = v > 10 ? `blur(${Math.min(blurMax, (v - 10) / 7)}px)` : "none";
      let fo = 0, fc = "#fff"; for (const [h, c, amt, dur] of flashes) { const d = t - h; if (d >= 0 && d < dur * 5) { const o = amt * Math.exp(-d / dur); if (o > fo) { fo = o; fc = c; } } }
      flashEl.style.opacity = fo; flashEl.style.background = fc;
      for (const a of anims) {
        if (a.node._center) a.node.style.left = (a.node._cx - a.node.offsetWidth / 2) + "px";
        const d = t - a.at, gone = t > a.until ? clamp((t - a.until) / .35) : 0;
        let o = clamp(d / .3), tr = "", fl = "none";
        if (a.kind === "blur") { tr = `translateY(${(1 - out(d / .4)) * 40}px)`; fl = d < .4 ? `blur(${(1 - clamp(d / .4)) * 10}px)` : "none"; }
        if (a.kind === "left") { tr = `translateX(${(1 - out(d / .4)) * -80}px)`; fl = d < .4 ? `blur(${(1 - clamp(d / .4)) * 10}px)` : "none"; }
        if (a.kind === "pop") { o = clamp(d / .12); tr = `scale(${.4 + .6 * back(d / a.dur)})`; a.node.style.transformOrigin = "50% 60%"; }
        if (a.kind === "slam") { o = clamp(d / .05); const s = d < .14 ? 2.4 - 1.4 * (d / .14) : 1 + .03 * Math.exp(-(d - .14) * 9) * Math.sin((d - .14) * 40);
          tr = `rotate(${a.rot}deg) scale(${s})`; a.node.style.transformOrigin = "50% 50%"; fl = d < .14 ? `blur(${(1 - d / .14) * 6}px)` : "none"; }
        if (a.kind === "drop") { const p = back(d / .5); tr = `translateY(${(1 - p) * -260}px) rotate(${a.rot * p}deg)`; o = clamp(d / .1); }
        if (a.kind === "fly") { const p = out(d / a.dur), [fx, fy] = a.from || [0, 300]; tr = `translate(${fx * (1 - p)}px, ${fy * (1 - p)}px) rotate(${a.rot * (1 - p)}deg)`; o = clamp(d / .1);
          fl = d < a.dur * .6 ? `blur(${(1 - clamp(d / (a.dur * .6))) * 8}px)` : "none"; }
        if (a.kind === "fade") o = clamp(d / a.dur);
        if (gone) { o *= 1 - gone; tr += ` translateY(${-60 * gone}px)`; fl = `blur(${gone * 12}px)`; }
        a.node.style.opacity = d < 0 ? 0 : o; a.node.style.transform = tr; a.node.style.filter = fl;
      }
      turb.setAttribute("seed", Math.floor(t * 15) % 997);
      let sw = -1; for (const b of sweeps) { const d = (t - b) / 1.6; if (d >= 0 && d <= 1) sw = d; }
      const lx = 50 + 18 * Math.sin(t * .35), ly = 30 + 10 * Math.cos(t * .27);
      lamp.style.background = `radial-gradient(ellipse 1300px 900px at ${lx}% ${ly}%, rgba(255,244,223,.10), transparent 70%)` +
        (sw >= 0 ? `, linear-gradient(115deg, transparent ${sw * 140 - 30}%, rgba(255,244,223,.12) ${sw * 140 - 15}%, transparent ${sw * 140}%)` : "");
    };
    window.addEventListener("load", () => {
      const q = new URLSearchParams(location.search), start = Number(q.get("t") || opt.A);
      if (q.has("play")) { const t0 = performance.now() - 1000 * start; const f = () => { seek((performance.now() - t0) / 1000); requestAnimationFrame(f); }; f(); }
      else seek(start);
    });
    return { el, anno, animate, draw, count, loop, sfx, punch, flash, cam: (k) => (keys = k), hit: (t, amp = 18) => hits.push([t, amp]),
      beats: (l) => (sweeps = l), tick: (f) => ticks.push(f), world, clamp, io, out, back };
  };
})();
