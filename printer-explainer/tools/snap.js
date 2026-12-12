// node tools/snap.js "scenes" "t1,t2,..." [v] -> /tmp scratch PNGs (1x) for inspection
const { chromium } = require("playwright"); const path = require("path");
(async () => {
  const [sc, ts, v, hook] = process.argv.slice(2), V = v === "v";
  const out = process.env.SNAP || "/tmp/claude-0/-home-user-youtube/b961ae5e-0c4b-5153-aba1-f10e8124d8cb/scratchpad/snap";
  require("fs").mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: V ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 } });
  const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  await p.goto("file://" + path.resolve(__dirname, "../video/printer.html") + `?scenes=${sc}${V ? "&v=1" : ""}${hook ? "&hook=" + encodeURIComponent(hook) : ""}`);
  await p.evaluate(() => document.fonts.ready);
  if (errs.length) { console.log("ERR", errs); }
  for (const t of ts.split(",").map(Number)) {
    await p.evaluate((t) => seek(t), t); await p.waitForTimeout(30);
    const f = `${out}/${V ? "v" : "w"}_${t.toFixed(2)}.png`; await (await p.$("#frame")).screenshot({ path: f }); console.log(f);
  }
  await b.close();
})();
