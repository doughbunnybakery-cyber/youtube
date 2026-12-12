// Render video/printer.html to H.264 frames at 30 fps with N parallel browsers, then concatenate.
// Usage: node tools/render.js OUT.mp4 [workers=3] [t0=0] [t1=TL.total] [v=0] [scenes] [hook]
// Also writes OUT.meta.json (SFX cues + manifest beats) next to OUT.
const { chromium } = require("playwright"); const { spawn, execFileSync } = require("child_process");
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, ".."), FPS = 30;
(async () => {
  const [out, wk, a0, a1, vv, scenes, hook, win] = process.argv.slice(2); const V = vv === "1", W = Number(wk || 3);
  const q = [V ? "v=1" : "", scenes ? "scenes=" + scenes : "", hook ? "hook=" + encodeURIComponent(hook) : "", win ? "win=" + win : "", process.env.FX ? "fx=" + process.env.FX : "", process.env.BG ? "bg=" + process.env.BG : "", process.env.LOC ? "loc=1" : ""].filter(Boolean).join("&");
  const PAGE = "file://" + path.join(ROOT, "video/printer.html") + (q ? "?" + q : "");
  const vp = V ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 };
  const probe = await chromium.launch(), pp = await probe.newPage({ viewport: vp });
  await pp.goto(PAGE); const meta = await pp.evaluate(() => ({ total: TL.total, sfx: window.SFX, beats: window.BEATS, drama: window.DRAMA })); await probe.close();
  const t0 = Number(a0 || 0), t1 = Number(a1 || meta.total);
  fs.writeFileSync(out.replace(/\.mp4$/, ".meta.json"), JSON.stringify(meta));
  const n = Math.round((t1 - t0) * FPS), per = Math.ceil(n / W), started = Date.now();
  const parts = await Promise.all(Array.from({ length: W }, async (_, w) => {
    const a = w * per, b = Math.min(n, a + per), file = out + `.part${w}.mp4`;
    const browser = await chromium.launch(), page = await browser.newPage({ viewport: vp });
    page.on("pageerror", (e) => { console.error("page error:", e.message); process.exit(1); });
    await page.goto(PAGE); await page.evaluate(() => document.fonts.ready);
    const frame = await page.$("#frame");
    const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
      "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-r", String(FPS), file], { stdio: ["pipe", "inherit", "inherit"] });
    for (let f = a; f < b; f++) {
      await page.evaluate((t) => seek(t), t0 + f / FPS);
      const buf = await frame.screenshot({ type: "jpeg", quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
      if (w === 0 && (f - a) % 900 === 0) console.log(`worker0 ${f - a}/${b - a} frames, ${((Date.now() - started) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end(); await new Promise((r) => ff.on("close", r)); await browser.close();
    return file;
  }));
  fs.writeFileSync(out + ".parts.txt", parts.map((p) => `file '${path.resolve(p)}'`).join("\n"));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", out + ".parts.txt", "-c", "copy", out]);
  parts.forEach((p) => fs.unlinkSync(p)); fs.unlinkSync(out + ".parts.txt");
  console.log(`video: ${n} frames in ${((Date.now() - started) / 1000).toFixed(0)}s -> ${out}`);
})();
