// Deterministic timeline engine: window.seek(t) puts every element in its state at time t.
// No wall-clock animation, so frames render identically in preview and export.
(function () {
  const TL = window.TIMELINE;
  const stage = document.getElementById("stage");
  const items = [];   // {node, in, out, anim, fade}
  const ticks = [];   // fn(t)
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ease = (x) => 1 - Math.pow(1 - clamp(x), 3);
  const easeIO = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };

  function make(html, style = {}) {
    const d = document.createElement("div");
    d.className = "item";
    d.innerHTML = html;
    Object.assign(d.style, style);
    stage.appendChild(d);
    return d;
  }

  // Scene helper: cue times are relative to the scene's voiceover.
  function scene(idx) {
    const s = TL.scenes[idx];
    const P = (p, f = 0) => {
      const para = s.paras[Math.min(p, s.paras.length - 1)];
      return s.vo_start + para.start + f * (para.end - para.start);
    };
    const W = (sec) => s.vo_start + sec;
    const END = s.end, START = s.start + (s.card ? s.card.end - s.card.start : 0);
    function add(html, opt = {}) {
      const node = make(html, {
        left: (opt.x ?? 0) + "px", top: (opt.y ?? 0) + "px",
        width: opt.w ? opt.w + "px" : undefined, height: opt.h ? opt.h + "px" : undefined,
        ...(opt.style || {}),
      });
      if (opt.cls) node.classList.add(...opt.cls.split(" "));
      items.push({ node, in: opt.in ?? START, out: opt.out ?? END, anim: opt.anim || "fade", fade: opt.fade ?? 0.45 });
      return node;
    }
    return { s, P, W, END, START, add, tick: (fn) => ticks.push(fn) };
  }

  function apply(it, t) {
    const { node } = it;
    if (t < it.in - 0.01 || t > it.out + it.fade) { node.style.display = "none"; return; }
    node.style.display = "";
    const a = ease((t - it.in) / it.fade);
    const b = 1 - ease((t - it.out) / it.fade);
    const v = Math.min(a, b);
    node.style.opacity = v;
    let tr = "";
    if (it.anim === "up") tr = `translateY(${(1 - a) * 28}px)`;
    else if (it.anim === "pop") tr = `scale(${0.85 + 0.15 * a})`;
    else if (it.anim === "left") tr = `translateX(${(1 - a) * -40}px)`;
    else if (it.anim === "right") tr = `translateX(${(1 - a) * 40}px)`;
    node.style.transform = tr;
  }

  window.seek = function (t) {
    for (const it of items) apply(it, t);
    for (const fn of ticks) fn(t);
  };
  window.ENGINE = { scene, make, clamp, ease, easeIO, TL };
})();
