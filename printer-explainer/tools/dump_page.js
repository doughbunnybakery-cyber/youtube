// Dump the page's beats, SFX cues and camera keys (wide or ?v=1) -> JSON on stdout.
const { chromium } = require("playwright"); const path = require("path");
(async () => { const V = process.argv[2] === "v"; const b = await chromium.launch(); const p = await b.newPage({ viewport: V ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 } });
  await p.goto("file://" + path.resolve(__dirname, "../video/printer.html") + (V ? "?v=1" : ""));
  const d = await p.evaluate(() => ({ total: TL.total, beats: BEATS, sfx: SFX, cam: CAMK, calc: CALC }));
  process.stdout.write(JSON.stringify(d)); await b.close(); })();
