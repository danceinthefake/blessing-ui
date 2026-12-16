import { chromium } from "playwright";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const routes = [
  "",
  "guide",
  "components",
  "blocks",
  "design",
  "id",
  "components/button",
  "components/markdown",
  "guide/conventions",
  "id/guide/conventions",
];
const limit = 1;
const browser = await chromium.launch();
let failed = 0;
try {
  for (const route of routes) {
    for (const width of [390, 1280]) {
      for (const mood of ["light", "dark"]) {
        const shots = [];
        for (const port of [4295, 4301]) {
          const page = await browser.newPage({
            viewport: { width, height: 900 },
            colorScheme: mood,
            reducedMotion: "reduce",
          });
          page.setDefaultTimeout(15000);
          await page.addInitScript((value) => {
            localStorage.setItem("bless-theme", value);
            localStorage.setItem("vitepress-theme-appearance", value);
          }, mood);
          const response = await page.goto("http://localhost:" + port + "/" + route, {
            waitUntil: "networkidle",
          });
          if (!response?.ok()) throw new Error("Failed " + port + " " + route);
          await page.evaluate(() => document.fonts.ready);
          shots.push(PNG.sync.read(await page.screenshot({ animations: "disabled", caret: "hide" })));
          await page.close();
        }
        const pixels = pixelmatch(shots[0].data, shots[1].data, null, width, 900, { threshold: 0.1 });
        const pct = (pixels * 100) / (width * 900);
        const mark = pct > limit ? "FAIL" : "ok";
        if (pct > limit) failed += 1;
        console.log(mark, route, width, mood, pct.toFixed(2) + "%");
      }
    }
  }
} finally {
  await browser.close();
}
if (failed) process.exitCode = 1;
