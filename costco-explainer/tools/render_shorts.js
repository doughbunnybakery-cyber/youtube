// Render the five Shorts natively at 1080×1920 from video/vertical.html, with the same
// voiceover + music as the long-form draft (output/soundtrack.wav), sped up by SPEED.
// Audio uses atempo (pitch preserved); animation frames are sampled SPEED× faster so motion stays smooth.
// Usage: node tools/render_shorts.js [speed=1.25]
const { chromium } = require("playwright");
const { spawn, execFileSync } = require("child_process");
const fs = require("fs"), path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SPEED = Number(process.argv[2] || 1.25), FPS = 30;
const OUT = path.join(ROOT, "output/shorts");
const SHORTS = [ // start/end are seconds in the long-form draft; cuts sit in VO pauses between sentences
  ["01_how_many_costco_trips_cover_the_65_fee", 295.33, 322.73],
  ["02_costcos_5.9_billion_isnt_profit", 243.59, 279.79],
  ["03_why_costco_gives_you_fewer_choices", 107.24, 136.74],
  ["04_how_costco_sells_inventory_before_paying", 165.89, 184.14],
  ["05_why_costco_charges_you_just_to_shop", 367.72, 406.82],
];

async function renderOne(browser, [name, a, b]) {
  const outDur = (b - a) / SPEED, n = Math.round(outDur * FPS);
  const tmpV = path.join(OUT, `.${name}.video.mp4`), tmpA = path.join(OUT, `.${name}.audio.m4a`);
  const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-r", String(FPS), tmpV], { stdio: ["pipe", "inherit", "inherit"] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto("file://" + path.join(ROOT, "video/vertical.html"));
  await page.evaluate(() => document.fonts.ready);
  const stage = await page.$("#stage");
  for (let f = 0; f < n; f++) {
    await page.evaluate((t) => seek(t), a + (f / FPS) * SPEED);
    const buf = await stage.screenshot({ type: "jpeg", quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
  }
  ff.stdin.end(); await new Promise((r) => ff.on("close", r)); await page.close();
  const fo = (outDur - 0.06).toFixed(3);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", path.join(ROOT, "output/soundtrack.wav"),
    "-af", `atrim=start=${a}:end=${b},asetpts=PTS-STARTPTS,atempo=${SPEED},afade=t=in:d=0.04,afade=t=out:st=${fo}:d=0.06`,
    "-c:a", "aac", "-b:a", "192k", tmpA]);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", tmpV, "-i", tmpA, "-map", "0:v", "-map", "1:a", "-c", "copy",
    "-shortest", "-movflags", "+faststart", path.join(OUT, `${name}.mp4`)]);
  fs.unlinkSync(tmpV); fs.unlinkSync(tmpA);
  console.log(`${name}: ${a}–${b} → ${outDur.toFixed(2)} s at ${SPEED}×`);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  await Promise.all(SHORTS.map((s) => renderOne(browser, s)));
  await browser.close();
})();
