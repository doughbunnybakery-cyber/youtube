// Render still frames at given times for review: node tools/preview.js out_dir t1 t2 ...
const { chromium } = require("playwright");
const path = require("path");
(async () => {
  const [out, ...times] = process.argv.slice(2);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto("file://" + path.resolve(__dirname, "../video/index.html"));
  await page.evaluate(() => document.fonts.ready);
  for (const t of times) {
    await page.evaluate((t) => seek(t), Number(t));
    await page.screenshot({ path: path.join(out, `t${String(t).padStart(6, "0")}.png`) });
  }
  await browser.close();
})();
