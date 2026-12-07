// Drama layer (opt-in, shared by kit9.js and kit16.js): Kit({ A, drama: level }).
// It reads the moments a page already marks (hit() shakes, "slam" entrances, buzz / coin / ding cues) and adds,
// scaled by `level` (Shorts 1, long form ~0.6): a zoom punch, a short flash, bigger shakes, screen-space speed
// lines on the biggest moments, and a swish on fast camera moves. It also shortens camera moves (whip pans).
// It never changes text, figures or timing. window.DRAMA lists the moments (used by tools/real_sfx.py).
(function () {
  window.Drama = function (api, level) {
    const { frame, W, H, hits, anims, SFX, punch, flash, keys } = api, L = level;
    const out = (x) => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);
    const moments = (window.DRAMA = []);
    // speed lines: one overlay centred on the screen, shown for 0.5 s after each big moment
    const n = 34, sv = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    sv.setAttribute("width", W); sv.setAttribute("height", H); sv.style.cssText = "position:absolute;left:0;top:0;pointer-events:none;opacity:0";
    sv.innerHTML = `<g transform="translate(${W / 2} ${H / 2})"><g class="r">${Array.from({ length: n }, (_, k) => {
      const a = k / n * Math.PI * 2 + (k % 3) * .05, r0 = Math.min(W, H) * .36 + (k * 53) % 90, r1 = r0 + Math.max(W, H) * .32 + (k * 97) % 200;
      return `<line x1="${Math.cos(a) * r0}" y1="${Math.sin(a) * r0}" x2="${Math.cos(a) * r1}" y2="${Math.sin(a) * r1}" stroke="#F7E8C6" stroke-width="${6 + k % 3 * 3}" stroke-linecap="round"/>`; }).join("")}</g></g>`;
    frame.insertBefore(sv, document.getElementById("lamp"));
    const ring = sv.querySelector(".r"), bigs = [];

    let done = false;
    function apply() {
      if (done) return; done = true;
      // 1. shakes: every hit() is a moment; size by its amplitude
      for (const h of hits) {
        const amp = h[1], big = amp >= 12, mid = amp >= 8;
        h[1] = amp * (1 + .45 * L);
        punch(h[0] - .03, (big ? .11 : mid ? .07 : .04) * L, big ? .15 : .12);
        flash(h[0] - .05, "#fff", (big ? .55 : mid ? .3 : .15) * L, .09);
        if (big) bigs.push(h[0] - .05);
        moments.push({ t: h[0] - .05, size: big ? "big" : mid ? "mid" : "small" });
      }
      // 2. slam entrances with no hit of their own get a small punch
      for (const a of anims) if (a.kind === "slam" && !hits.some((h) => Math.abs(h[0] - a.at) < .3)) {
        punch(a.at + .1, .05 * L); flash(a.at + .1, "#fff", .2 * L, .08); moments.push({ t: a.at + .1, size: "mid" });
      }
      // 3. sound-led accents
      for (const c of SFX.slice()) {
        if (c.name === "buzz") { flash(c.t, "#E0473F", .28 * L, .1); punch(c.t, .035 * L); }
        if (c.name === "coin" || c.name === "ding") punch(c.t, .03 * L);
      }
      // 4. fast camera moves get a swish (unless a whoosh is already there)
      for (let i = 1; i < keys().length; i++) {
        const [a, ax, ay, az] = keys()[i - 1], [b, bx, by, bz] = keys()[i], d = b - a;
        const dist = Math.hypot(bx - ax, by - ay) * Math.max(az, bz) + Math.abs(bz - az) * 1200;
        if (d > 0 && d <= .7 && dist > 450 && !SFX.some((c) => /whoosh|swish/.test(c.name) && Math.abs(c.t - (a + d * .3)) < .5))
          SFX.push({ t: a + d * .25, name: "swish", db: -17 - 4 * (1 - L) });
      }
    }
    return {
      apply,
      seek(t) {
        apply();
        let o = 0, s = 1; for (const b of bigs) { const p = (t - b) / .5; if (p >= 0 && p <= 1) { o = (1 - p) * .7 * L; s = .75 + .6 * out(p); } }
        sv.style.opacity = o; ring.setAttribute("transform", `scale(${s})`);
      },
    };
  };
})();
