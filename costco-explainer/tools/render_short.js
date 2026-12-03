// Render one vertical Short page at 1x: frames from video/<page> (window.seek, long-form time),
// audio = original VO + music for [A, B] plus the page's window.SFX cues, mixed straight in (the
// original Short 01 style: simple synthesized effects from tools/make_sfx.py, no ducking or bus processing).
// Usage: node tools/render_short.js <page.html> <output-name> <A> <B>
//   AUDIO_ONLY=1 remixes the sound onto the existing MP4.
const { chromium } = require("playwright");
const { spawn, execFileSync } = require("child_process");
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const [PAGE, NAME, A, B] = [process.argv[2], process.argv[3], Number(process.argv[4]), Number(process.argv[5])];
// Cue names from the pages mapped onto the original effect set; build-up cues (riser, swell) are skipped.
const ALIAS = { impact: "stamp", riser: null, swell: null };
const FPS = 30, OUT = path.join(ROOT, "output/shorts");
const tmpV = path.join(OUT, `.${NAME}.video.mp4`), tmpA = path.join(OUT, `.${NAME}.audio.m4a`);

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on("pageerror", (e) => { console.error("page error:", e.message); process.exit(1); });
  await page.goto("file://" + path.join(ROOT, "video", PAGE));
  await page.evaluate(() => document.fonts.ready);
  const sfx = await page.evaluate(() => window.SFX);
  const frame = await page.$("#frame");
  const n = Math.round((B - A) * FPS);
  const AUDIO_ONLY = !!process.env.AUDIO_ONLY;      // reuse the existing picture, remix audio only
  if (AUDIO_ONLY) { await browser.close(); execFileSync("ffmpeg", ["-v", "error", "-y", "-i", path.join(OUT, `${NAME}.mp4`), "-map", "0:v", "-c", "copy", tmpV]); }
  else {
  const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-r", String(FPS), tmpV], { stdio: ["pipe", "inherit", "inherit"] });
  for (let f = 0; f < n; f++) {
    await page.evaluate((t) => seek(t), A + f / FPS);
    const buf = await frame.screenshot({ type: "jpeg", quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
  }
  ff.stdin.end(); await new Promise((r) => ff.on("close", r)); await browser.close();
  }

  const cues = sfx.map((c) => ({ ...c, name: c.name in ALIAS ? ALIAS[c.name] : c.name }))
    .filter((c) => c.name && c.t >= A - 0.05 && c.t < B);
  const inputs = ["-i", path.join(ROOT, "output/soundtrack.wav")];
  let fc = `[0:a]atrim=start=${A}:end=${B},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo[base]`;
  cues.forEach((c, i) => {
    inputs.push("-i", path.join(ROOT, `audio/sfx/${c.name}.wav`));
    const skip = Math.max(0, A - c.t), ms = Math.max(0, Math.round((c.t - A) * 1000));
    fc += `;[${i + 1}:a]atrim=start=${skip.toFixed(3)},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,volume=${c.db}dB,adelay=${ms}|${ms}[s${i}]`;
  });
  const dur = (B - A).toFixed(3), fo = (B - A - 0.08).toFixed(3);
  fc += `;[base]${cues.map((_, i) => `[s${i}]`).join("")}amix=inputs=${cues.length + 1}:normalize=0:duration=first,apad,` +
        `afade=t=in:d=0.04,afade=t=out:st=${fo}:d=0.08,alimiter=limit=0.75:level=false[out]`;
  execFileSync("ffmpeg", ["-v", "error", "-y", ...inputs, "-filter_complex", fc, "-map", "[out]", "-t", dur, "-c:a", "aac", "-b:a", "192k", tmpA]);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", tmpV, "-i", tmpA, "-map", "0:v", "-map", "1:a", "-c", "copy", "-t", dur,
    "-movflags", "+faststart", path.join(OUT, `${NAME}.mp4`)]);
  fs.unlinkSync(tmpV); fs.unlinkSync(tmpA);
  console.log(`${NAME}: ${A}–${B} (${(B - A).toFixed(2)} s, 1×), ${cues.length} sound effects`);
})();
