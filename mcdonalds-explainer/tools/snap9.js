// Contact sheet for a vertical Short: node tools/snap9.js <page.html> <out.png> <t> [t ...]   (long-form seconds)
const { chromium } = require("playwright"); const path = require("path"); const { execFileSync } = require("child_process");
(async () => {
  const [page_, out, ...ts] = process.argv.slice(2), ROOT = path.resolve(__dirname, "..");
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: .3 });
  p.on("pageerror", (e) => { console.error("page error:", e.message); process.exit(1); });
  await p.goto("file://" + path.join(ROOT, "video", page_)); await p.evaluate(() => document.fonts.ready);
  const files = [];
  for (const [i, t] of ts.entries()) { await p.evaluate((t) => seek(t), Number(t)); const f = `${out}.${i}.png`;
    await (await p.$("#frame")).screenshot({ path: f }); files.push(f); }
  await b.close();
  const cols = Math.min(6, files.length), rows = Math.ceil(files.length / cols);
  execFileSync("ffmpeg", ["-v", "error", "-y", ...files.flatMap((f) => ["-i", f]), "-filter_complex",
    files.map((_, i) => `[${i}:v]drawtext=text='${ts[i]}':x=8:y=8:fontsize=22:fontcolor=white:box=1:boxcolor=black@.6[v${i}]`).join(";") + ";" +
    files.map((_, i) => `[v${i}]`).join("") + `xstack=inputs=${files.length}:layout=` +
    files.map((_, i) => `${(i % cols) ? Array.from({ length: i % cols }, () => "w0").join("+") : 0}_${Math.floor(i / cols) ? Array.from({ length: Math.floor(i / cols) }, () => "h0").join("+") : 0}`).join("|") +
    (files.length < cols * rows ? ":fill=black" : ""), out]);
  require("fs").readdirSync(path.dirname(out)).filter((f) => f.startsWith(path.basename(out) + ".")).forEach((f) => require("fs").unlinkSync(path.join(path.dirname(out), f)));
})();
