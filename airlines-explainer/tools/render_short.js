// Render one vertical Short (1080x1920, 30 fps) from video/<page>: frames via window.seek(t) in long-form time,
// sound = the original VO cut to [A, B] (word boundaries) + the music bed ducked under it + the page's window.SFX
// cues (the original simple synthesized set from tools/make_sfx.py), normalised to -14 LUFS.
// The picture and music run HEAD s before A and TAIL s after B so the Short doesn't start or stop on a hard cut;
// the voice itself is never extended.
// Usage: node tools/render_short.js <page.html> <output-name>      (A, B, HEAD, TAIL come from the page's window.CLIP)
//   AUDIO_ONLY=1 remixes the sound onto the existing MP4.
const { chromium } = require("playwright");
const { spawn, execFileSync } = require("child_process");
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const [PAGE, NAME] = [process.argv[2], process.argv[3]];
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
  const { A, B, HEAD, TAIL } = await page.evaluate(() => window.CLIP);
  const sfx = await page.evaluate(() => window.SFX);
  const P0 = A - HEAD, P1 = B + TAIL, n = Math.round((P1 - P0) * FPS);
  if (process.env.AUDIO_ONLY) { await browser.close(); execFileSync("ffmpeg", ["-v", "error", "-y", "-i", path.join(OUT, `${NAME}.mp4`), "-map", "0:v", "-c", "copy", tmpV]); }
  else {
    const frame = await page.$("#frame");
    const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
      "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", "-r", String(FPS), tmpV], { stdio: ["pipe", "inherit", "inherit"] });
    for (let f = 0; f < n; f++) {
      await page.evaluate((t) => seek(t), P0 + f / FPS);
      const buf = await frame.screenshot({ type: "jpeg", quality: 93 });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
      if (f % 300 === 0) process.stdout.write(`\r${NAME}: frame ${f}/${n}`);
    }
    ff.stdin.end(); await new Promise((r) => ff.on("close", r)); await browser.close();
  }

  const dur = P1 - P0, voMs = Math.round(HEAD * 1000);
  const cues = sfx.map((c) => ({ ...c, name: c.name in ALIAS ? ALIAS[c.name] : c.name })).filter((c) => c.name && c.t >= P0 && c.t < P1);
  const inputs = ["-i", path.join(ROOT, "audio/vo_full.wav"), "-i", path.join(ROOT, "audio/music_bed.wav")];
  let fc = `[0:a]atrim=start=${A}:end=${B},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,` +
           `afade=t=in:d=0.03,afade=t=out:st=${(B - A - 0.05).toFixed(3)}:d=0.05,adelay=${voMs}|${voMs},apad,atrim=end=${dur.toFixed(3)},asplit=2[vo][key]`;
  fc += `;[1:a]atrim=start=${P0}:end=${P1},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,volume=-21dB,` +
        `afade=t=in:d=0.4,afade=t=out:st=${(dur - 1.1).toFixed(3)}:d=1.1[m0];[m0][key]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[mus]`;
  cues.forEach((c, i) => {
    inputs.push("-i", path.join(ROOT, `audio/sfx/${c.name}.wav`));
    const ms = Math.round((c.t - P0) * 1000);
    fc += `;[${i + 2}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${c.db + 2}dB,adelay=${ms}|${ms}[s${i}]`;
  });
  fc += `;[vo][mus]${cues.map((_, i) => `[s${i}]`).join("")}amix=inputs=${cues.length + 2}:normalize=0:duration=first,apad,atrim=end=${dur.toFixed(3)},` +
        `loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[out]`;
  fs.writeFileSync(path.join(OUT, `.${NAME}.fc.txt`), fc);
  execFileSync("ffmpeg", ["-v", "error", "-y", ...inputs, "-filter_complex_script", path.join(OUT, `.${NAME}.fc.txt`), "-map", "[out]",
    "-c:a", "aac", "-b:a", "192k", tmpA]);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", tmpV, "-i", tmpA, "-map", "0:v", "-map", "1:a", "-c", "copy", "-t", dur.toFixed(3),
    "-movflags", "+faststart", path.join(OUT, `${NAME}.mp4`)]);
  for (const f of [tmpV, tmpA, path.join(OUT, `.${NAME}.fc.txt`)]) fs.unlinkSync(f);
  console.log(`\r${NAME}: VO ${A}–${B} (${dur.toFixed(2)} s with lead-in/out), ${cues.length} sound effects`);
})();
