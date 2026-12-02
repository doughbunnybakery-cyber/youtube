// Render video/index.html frame-by-frame to output/picture.mp4 (no audio).
// node tools/render.js [workers=4] [fps from timeline]
const { chromium } = require("playwright");
const { spawn, execFileSync } = require("child_process");
const fs = require("fs"), path = require("path");

const ROOT = path.resolve(__dirname, "..");
const TL = JSON.parse(fs.readFileSync(path.join(ROOT, "timeline.json"), "utf8"));
const FPS = TL.fps, N = Math.ceil(TL.duration * FPS);
const WORKERS = Number(process.argv[2] || 4);
const tmp = path.join(ROOT, "output", "segments");
fs.mkdirSync(tmp, { recursive: true });

async function worker(w, browser) {
  const a = Math.floor((N * w) / WORKERS), b = Math.floor((N * (w + 1)) / WORKERS);
  const out = path.join(tmp, `seg${w}.mp4`);
  const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-r", String(FPS), out], { stdio: ["pipe", "inherit", "inherit"] });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto("file://" + path.join(ROOT, "video/index.html"));
  await page.evaluate(() => document.fonts.ready);
  const stage = await page.$("#stage");
  for (let f = a; f < b; f++) {
    await page.evaluate((t) => seek(t), f / FPS);
    const buf = await stage.screenshot({ type: "jpeg", quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    if (w === 0 && (f - a) % 300 === 0) console.log(`worker0 ${Math.round((100 * (f - a)) / (b - a))}%`);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on("close", r));
  return out;
}

(async () => {
  const browser = await chromium.launch();
  const segs = await Promise.all(Array.from({ length: WORKERS }, (_, w) => worker(w, browser)));
  await browser.close();
  const list = path.join(tmp, "list.txt");
  fs.writeFileSync(list, segs.map((s) => `file '${s}'`).join("\n"));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", path.join(ROOT, "output/picture.mp4")]);
  console.log("wrote output/picture.mp4", N, "frames");
})();
