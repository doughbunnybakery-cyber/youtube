// Contact sheet of the 16:9 page: node tools/snap.js <out.png> <query> <t...>
// t is seconds, or "<scene>:<offset>" relative to that scene's VO start. Tiles are 640x360 with the time burned in.
const { chromium } = require("playwright"); const { execFileSync } = require("child_process");
const fs = require("fs"), path = require("path"), os = require("os");
(async () => {
  const [out, query, ...ts] = process.argv.slice(2);
  const ROOT = path.resolve(__dirname, ".."), tmp = fs.mkdtempSync(path.join(os.tmpdir(), "snap"));
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on("pageerror", (e) => { console.log("ERR", e.message); }); p.on("console", (m) => m.type() === "error" && console.log("CONSOLE", m.text()));
  await p.goto("file://" + path.join(ROOT, "video/airlines.html") + (query && query !== "-" ? "?" + query : "")); await p.evaluate(() => document.fonts.ready);
  const files = [];
  for (const [i, raw] of ts.entries()) {
    const t = raw.includes(":") ? await p.evaluate(([n, o]) => TL.scenes[n - 1].start + o, raw.split(":").map(Number)) : Number(raw);
    await p.evaluate((t) => seek(t), t);
    const f = `${tmp}/f_${String(i).padStart(2, "0")}.png`; await (await p.$("#frame")).screenshot({ path: f }); files.push([f, t]);
  }
  await b.close();
  const cols = Math.min(3, files.length), rows = Math.ceil(files.length / cols);
  files.forEach(([f, t]) => execFileSync("ffmpeg", ["-v", "error", "-y", "-i", f, "-vf", `scale=640:360,drawtext=text='${t.toFixed(1)}':x=8:y=8:fontsize=24:fontcolor=yellow:box=1:boxcolor=black@0.6`, f + ".s.png"]));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", "1", "-i", `${tmp}/f_%02d.png.s.png`, "-vf", `tile=${cols}x${rows}:padding=4`, "-frames:v", "1", out]);
  fs.rmSync(tmp, { recursive: true });
})();
