// Render Short 01 (style test): video/short01.html at 1× speed, 1080×1920, same VO + music,
// plus the sound effects the page lists in window.SFX (synthesized by tools/make_sfx.py).
// Usage: node tools/render_short01.js
const { chromium } = require("playwright");
const { spawn, execFileSync } = require("child_process");
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const NAME = "01_how_many_costco_trips_cover_the_65_fee", A = 295.33, B = 322.73, FPS = 30;
const OUT = path.join(ROOT, "output/shorts"), tmpV = path.join(OUT, ".s01.video.mp4"), tmpA = path.join(OUT, ".s01.audio.m4a");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto("file://" + path.join(ROOT, "video/short01.html"));
  await page.evaluate(() => document.fonts.ready);
  const sfx = await page.evaluate(() => window.SFX);
  const frame = await page.$("#frame");
  const n = Math.round((B - A) * FPS);
  const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-r", String(FPS), tmpV], { stdio: ["pipe", "inherit", "inherit"] });
  for (let f = 0; f < n; f++) {
    await page.evaluate((t) => seek(t), A + f / FPS);
    const buf = await frame.screenshot({ type: "jpeg", quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
  }
  ff.stdin.end(); await new Promise((r) => ff.on("close", r)); await browser.close();

  // audio: original VO+music for the span, plus each effect delayed to its cue
  const cues = sfx.filter((c) => c.t >= A - 0.05 && c.t < B);
  const inputs = ["-i", path.join(ROOT, "output/soundtrack.wav")];
  let fc = `[0:a]atrim=start=${A}:end=${B},asetpts=PTS-STARTPTS[base]`;
  cues.forEach((c, i) => {
    inputs.push("-i", path.join(ROOT, `audio/sfx/${c.name}.wav`));
    const ms = Math.max(0, Math.round((c.t - A) * 1000));
    fc += `;[${i + 1}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${c.db}dB,adelay=${ms}|${ms}[s${i}]`;
  });
  const dur = (B - A).toFixed(3), fo = (B - A - 0.06).toFixed(3);
  fc += `;[base]${cues.map((_, i) => `[s${i}]`).join("")}amix=inputs=${cues.length + 1}:normalize=0:duration=first,` +
        `afade=t=in:d=0.04,afade=t=out:st=${fo}:d=0.06,alimiter=limit=0.75:level=false[out]`;
  execFileSync("ffmpeg", ["-v", "error", "-y", ...inputs, "-filter_complex", fc, "-map", "[out]", "-t", dur, "-c:a", "aac", "-b:a", "192k", tmpA]);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", tmpV, "-i", tmpA, "-map", "0:v", "-map", "1:a", "-c", "copy", "-shortest",
    "-movflags", "+faststart", path.join(OUT, `${NAME}.mp4`)]);
  fs.unlinkSync(tmpV); fs.unlinkSync(tmpA);
  console.log(`${NAME}: ${A}–${B} (${(B - A).toFixed(2)} s, 1×), ${cues.length} sound effects`);
})();
