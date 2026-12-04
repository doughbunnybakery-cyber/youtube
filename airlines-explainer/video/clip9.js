// Helpers for the vertical airline Shorts. Clip(A, B) records the clip window for tools/render_short.js
// (VO cut at word boundaries A..B, picture/music run HEAD before and TAIL after) and returns phrase lookups on the
// real voiceover: T(phrase, k) = start of the k-th match inside the clip, Te = its end. Long-form time throughout.
(function () {
  const norm = (s) => s.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9$.]/g, "").replace(/\./g, "");
  window.Clip = function (A, B, HEAD = .4, TAIL = 1.3) {
    window.CLIP = { A, B, HEAD, TAIL };
    const W = TL.scenes.flatMap((s) => s.words).filter((w) => w.s >= A - .05 && w.s < B).flatMap((w) => {
      const parts = w.w.split("—"), d = (w.e - w.s) / parts.length;
      return parts.map((p, i) => ({ w: norm(p), s: w.s + d * i, e: w.s + d * (i + 1) }));
    });
    function find(phrase, k = 0) {
      const p = phrase.split(/\s+/).map(norm); let hit = 0;
      for (let i = 0; i <= W.length - p.length; i++)
        if (p.every((x, j) => W[i + j].w === x) && hit++ === k) return [W[i].s, W[i + p.length - 1].e];
      throw new Error(`clip ${A}-${B}: phrase not found: "${phrase}" #${k}`);
    }
    // Camera shots: each key is "be here by t"; the camera holds (slow push-in) until it has to move, then moves in `move` s.
    const shots = (K, keys, move = .8) => { const out = [];
      keys.forEach(([t, x, y, z, mv = move], i) => { if (i > 0) { const [pt, px, py, pz] = keys[i - 1]; if (t - mv > pt + .05) out.push([t - mv, px, py, pz * 1.025]); }
        out.push([t, x, y, z]); });
      K.cam(out); };
    return { shots, T: (p, k) => find(p, k)[0], Te: (p, k) => find(p, k)[1], A, B, P0: A - HEAD, P1: B + TAIL };
  };
})();
