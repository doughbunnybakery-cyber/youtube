// Scene helpers. Cue times come from the final paced VO: T(phrase) = start of that phrase in this scene (timing/timeline.json).
// Wide (1920x1080) and vertical (1080x1920) pages build the same scenes; s.L(wide, vert) picks the layout value.
// s.beat(t, visual, text) logs a visual beat for scene_manifest.json. s.shots([[t,x,y,z],...]) = camera ("be here by t").
(function () {
  const norm = (s) => s.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9$]/g, "");
  window.Common = function (K, V) {
    const SHOTS = [], BEATS = (window.BEATS = []), CALC = (window.CALC = []);
    const SX = (n) => (n - 1) * 2600;
    function scene(n) {
      const S = TL.scenes[n - 1], ox = SX(n), oy = 0;
      const W = S.lines.flatMap((l, li) => l.words.map((w) => ({ w: norm(w.w), s: w.s, e: w.e, li })));
      const root = K.el("", ox, oy);
      function find(phrase, k = 0) {
        const p = phrase.split(/\s+/).map(norm); let hit = 0;
        for (let i = 0; i <= W.length - p.length; i++) if (p.every((x, j) => W[i + j].w === x) && hit++ === k) return [W[i].s, W[i + p.length - 1].e];
        throw new Error(`scene ${n}: phrase not found: "${phrase}" #${k}`);
      }
      const T = (p, k) => find(p, k)[0], Te = (p, k) => find(p, k)[1];
      const A = (h, x, y, t, o = {}) => K.anno(h, x, y, t, { parent: root, ...o });
      const E = (h, x, y, o = {}) => K.el(h, x, y, { parent: root, ...o });
      const N = (nd, x, y, t, o = {}) => { const d = K.el("", x, y, { parent: root }); d.appendChild(nd); return t == null ? d : K.animate(d, t, o); };
      const L = (w, v) => (V ? v : w);
      const beat = (t, visual, text = "") => BEATS.push({ scene: n, t, visual, text });
      const shots = (list) => SHOTS.push({ n, ox, oy, end: S.end, list: list.map((k) => k.slice()) });
      const line = (i) => S.lines[i - 1];
      // calc spans: no reframing (auto shots) inside them
      S.lines.forEach((l) => { if (l.calc) CALC.push([find(l.calc.split(" ").slice(0, 3).join(" "))[0] - .6, l.end + .3]); });
      return { n, S, start: S.start, end: S.end, V, L, T, Te, A, E, N, beat, shots, line, root, ox, oy };
    }
    function finish() {
      const CAM = [];
      for (const sc of SHOTS) {
        let list = sc.list.sort((a, b) => a[0] - b[0]);
        // safety net: never more than ~6 s without a visual beat -> slow reframe at a phrase start (not inside calculations)
        const bt = BEATS.filter((b) => b.scene === sc.n).map((b) => b.t).concat(list.map((k) => k[0])).sort((a, b) => a - b);
        const starts = CAP.map((p) => p.s).filter((x) => x > TL.scenes[sc.n - 1].start + 1 && x < sc.end - 1);
        let last = TL.scenes[sc.n - 1].start;
        const all = bt.concat([sc.end]);
        for (const b of all) {
          while (b - last > 6) {
            const cand = starts.filter((x) => x > last + 2.5 && x < last + 6 && !CALC.some(([a, z]) => x > a && x < z)).pop();
            if (!cand) break;
            const cur = list.filter((k) => k[0] <= cand).pop() || list[0], flip = (BEATS.filter((q) => q.auto).length % 2) ? 1 : -1;
            const k = [cand, cur[1] + flip * 40, cur[2] - 20, cur[3] * (cur.auto ? 1 / 1.08 : 1.08)]; k.auto = 1;
            list.push(k); list.sort((a, b) => a[0] - b[0]);
            BEATS.push({ scene: sc.n, t: cand, visual: "camera reframe (slow push)", text: "", auto: 1 }); last = cand;
          }
          last = Math.max(last, b);
        }
        // vertical clips are continuous extracts: the camera only starts moving AT a shot time (never leaves early)
        if (V) list = list.map((k, i) => { const q = k.slice(); q.auto = k.auto; if (i > 0) q[0] += .8; return q; });
        list.forEach((k, i) => {
          if (i > 0) { const p = list[i - 1], tm = Math.max(p[0] + .2, k[0] - .8); CAM.push([tm, p[1] + sc.ox, p[2] + sc.oy, p[3] * 1.015]); }
          CAM.push([k[0], k[1] + sc.ox, k[2] + sc.oy, k[3]]);
        });
        const l = list[list.length - 1]; CAM.push([sc.end + .05, l[1] + sc.ox, l[2] + sc.oy, l[3] * 1.015]);
      }
      CAM.sort((a, b) => a[0] - b[0]); K.cam(CAM); window.CAMK = CAM;
    }
    return { scene, finish, SX };
  };
  // caption overlay + pinned label + (vertical) hook title, all screen-space
  window.Overlay = function (K, V, o = {}) {
    const frame = document.getElementById("frame"), lamp = document.getElementById("lamp");
    const cap = document.createElement("div"); cap.id = "cap";
    cap.style.cssText = V ? "left:60px;width:840px;top:1196px" : "left:210px;width:1500px;top:952px";
    frame.insertBefore(cap, null);
    const pin = document.createElement("div"); pin.className = "pin"; pin.textContent = "FICTIONAL PRICES";
    pin.style.cssText = V ? "left:60px;top:84px" : "left:44px;top:40px"; frame.appendChild(pin);
    let hook = null;
    if (o.hook) { hook = document.createElement("div"); hook.id = "hook"; hook.innerHTML = `<span>${o.hook}</span>`; frame.appendChild(hook); }
    let lastKey = "";
    K.tick((t) => {
      pin.style.display = t >= (o.pinAt ?? 0) ? "" : "none";
      const p = CAP.find((q) => t >= q.s - .05 && t < q.hold && (!window.CAMWIN || q.s >= window.CAMWIN[0] - .01));
      const act = p ? p.words.findIndex((w, i) => t >= w.s - .03 && (i === p.words.length - 1 || t < p.words[i + 1].s - .03)) : -1;
      const key = p ? p.s + ":" + act : "";
      if (key !== lastKey) { lastKey = key;
        cap.innerHTML = p ? `<span class="ph">${p.words.map((w, i) => `<span class="w${i === act ? " on" : ""}">${w.w}</span>`).join(" ")}</span>` : ""; }
    });
  };
})();
