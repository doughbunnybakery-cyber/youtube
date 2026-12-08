// Render one vertical Short (1080x1920, 30 fps) from video/<page> without sound effects:
// picture via window.seek(t) in long-form time; sound = the original VO cut to [A, B] (word boundaries) + the music bed
// ducked under it. The real recorded SFX go on top afterwards (tools/short_sfx.py, real-sfx skill).
// The picture and music run HEAD s before A and TAIL s after B; the voice itself is never extended.
// Usage: node tools/render_short.js <page.html> <name>
//   -> output/shorts/.<name>_nosfx.mov (video + PCM VO/music) and audio/shorts/<name>_events.json (the page's cue list,
//      times relative to the Short's start).  AUDIO_ONLY=1 reuses the rendered picture.
const { chromium } = require("playwright");
const { spawn, execFileSync } = require("child_process");
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const [PAGE, NAME] = [process.argv[2], process.argv[3]];
const FPS = 30, OUT = path.join(ROOT, "output/shorts");
const tmpV = path.join(OUT, `.${NAME}.video.mp4`), tmpA = path.join(OUT, `.${NAME}.base.wav`);

(async () => {
  fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(path.join(ROOT, "audio/shorts"), { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on("pageerror", (e) => { console.error("page error:", e.message); process.exit(1); });
  await page.goto("file://" + path.join(ROOT, "video", PAGE));
  await page.evaluate(() => document.fonts.ready);
  const { A, B, HEAD, TAIL } = await page.evaluate(() => window.CLIP);
  const { sfx, drama } = await page.evaluate(() => ({ sfx: window.SFX, drama: window.DRAMA || [] }));
  const P0 = A - HEAD, P1 = B + TAIL, n = Math.round((P1 - P0) * FPS), dur = P1 - P0;
  // events for the real-sfx skill: gain from the page's dB (-15 dB = full), a low hit under each big drama moment
  const ev = sfx.filter((c) => c.t >= P0 && c.t < P1).map((c) => ({ t: +(c.t - P0).toFixed(3), type: c.name, g: +Math.min(1, 10 ** ((c.db + 15) / 20)).toFixed(3) }));
  for (const m of drama) if (m.size === "big" && m.t >= P0 && m.t < P1) ev.push({ t: +(m.t - P0).toFixed(3), type: "hit", g: .4 });
  ev.sort((a, b) => a.t - b.t);
  fs.writeFileSync(path.join(ROOT, `audio/shorts/${NAME}_events.json`), JSON.stringify(ev, null, 0).replace(/},/g, "},\n"));
  if (!process.env.AUDIO_ONLY) {
    const frame = await page.$("#frame");
    const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
      "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", "-r", String(FPS), tmpV], { stdio: ["pipe", "inherit", "inherit"] });
    for (let f = 0; f < n; f++) {
      await page.evaluate((t) => seek(t), P0 + f / FPS);
      const buf = await frame.screenshot({ type: "jpeg", quality: 93 });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
      if (f % 300 === 0) process.stdout.write(`\r${NAME}: frame ${f}/${n}`);
    }
    ff.stdin.end(); await new Promise((r) => ff.on("close", r));
  }
  await browser.close();
  const voMs = Math.round(HEAD * 1000);
  const fc = `[0:a]atrim=start=${A}:end=${B},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,` +
    `afade=t=in:d=0.03,afade=t=out:st=${(B - A - 0.05).toFixed(3)}:d=0.05,adelay=${voMs}|${voMs},apad,atrim=end=${dur.toFixed(3)},asplit=2[vo][key];` +
    `[1:a]atrim=start=${P0}:end=${P1},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,volume=-21dB,` +
    `afade=t=in:d=0.4,afade=t=out:st=${(dur - 1.1).toFixed(3)}:d=1.1[m0];[m0][key]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[mus];` +
    `[vo][mus]amix=inputs=2:normalize=0:duration=first,apad,atrim=end=${dur.toFixed(3)}[out]`;
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", path.join(ROOT, "audio/vo_full.wav"), "-i", path.join(ROOT, "audio/music_bed.wav"),
    "-filter_complex", fc, "-map", "[out]", "-c:a", "pcm_s16le", tmpA]);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", tmpV, "-i", tmpA, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "pcm_s16le",
    "-t", dur.toFixed(3), path.join(OUT, `.${NAME}_nosfx.mov`)]);
  fs.unlinkSync(tmpA); if (!process.env.KEEP_VIDEO) fs.unlinkSync(tmpV);
  console.log(`\r${NAME}: VO ${A}–${B} (${dur.toFixed(2)} s with lead-in/out), ${ev.length} SFX events`);
})();
