// Render video/airlines.html to MP4 frames (1920x1080, 30 fps) with N parallel browsers, then concatenate.
// Usage: node tools/render.js [workers=3] [t0=0] [t1=TL.total]   -> output/.video.mp4 and output/sfx.json
const { chromium } = require("playwright"); const { spawn, execFileSync } = require("child_process");
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, ".."), OUT = path.join(ROOT, "output"), FPS = 30;
const PAGE = "file://" + path.join(ROOT, "video/airlines.html");
(async () => {
  const W = Number(process.argv[2] || 3);
  const probe = await chromium.launch(), pp = await probe.newPage();
  await pp.goto(PAGE); const meta = await pp.evaluate(() => ({ total: TL.total, sfx: window.SFX })); await probe.close();
  const t0 = Number(process.argv[3] || 0), t1 = Number(process.argv[4] || meta.total);
  fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, "sfx.json"), JSON.stringify(meta.sfx));
  const n = Math.round((t1 - t0) * FPS), per = Math.ceil(n / W), started = Date.now();
  const parts = await Promise.all(Array.from({ length: W }, async (_, w) => {
    const a = w * per, b = Math.min(n, a + per), file = path.join(OUT, `.part${w}.mp4`);
    const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
    page.on("pageerror", (e) => { console.error("page error:", e.message); process.exit(1); });
    await page.goto(PAGE); await page.evaluate(() => document.fonts.ready);
    const frame = await page.$("#frame");
    const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
      "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-r", String(FPS), file], { stdio: ["pipe", "inherit", "inherit"] });
    for (let f = a; f < b; f++) {
      await page.evaluate((t) => seek(t), t0 + f / FPS);
      const buf = await frame.screenshot({ type: "jpeg", quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
      if (w === 0 && (f - a) % 600 === 0) console.log(`worker0 ${f - a}/${b - a} frames, ${((Date.now() - started) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end(); await new Promise((r) => ff.on("close", r)); await browser.close();
    return file;
  }));
  fs.writeFileSync(path.join(OUT, ".parts.txt"), parts.map((p) => `file '${p}'`).join("\n"));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", path.join(OUT, ".parts.txt"), "-c", "copy", path.join(OUT, ".video.mp4")]);
  parts.forEach((p) => fs.unlinkSync(p)); fs.unlinkSync(path.join(OUT, ".parts.txt"));
  console.log(`video: ${n} frames in ${((Date.now() - started) / 1000).toFixed(0)}s`);
})();
