import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.setDefaultTimeout(3500);
  await page.goto(server.resolvedUrls.local[0] + "#playground");
  await page.locator('[href="#surfaces"]').click();
  await page.locator("summary").click();
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  const choose = (name, value) => page.getByRole("combobox", { name }).selectOption(value);
  const box = page.locator(".viewport");
  let checks = 0,
    scans = 0;
  for (const screen of [1280, 320]) {
    await page.setViewportSize({ width: screen, height: 960 });
    for (const width of ["260", "360", "560"]) {
      await choose("Panel limit", width);
      for (const mode of ["auto", "below", "wrap", "scroll"]) {
        await choose("Table overflow", mode);
        await page.waitForFunction(() => {
          const el = document.querySelector(".viewport");
          return el.scrollWidth > el.clientWidth === el.hasAttribute("tabindex");
        });
        const data = await box.evaluate((el) => [
          el.clientWidth,
          el.scrollWidth,
          el.querySelector("tbody tr:last-child").offsetHeight,
          el.offsetHeight +
            (el.nextElementSibling.matches("p") ? 16 + el.nextElementSibling.offsetHeight : 0),
        ]);
        if (screen === 1280) console.log(width, mode, ...data);
        if (mode !== "scroll") assert.equal(data[0], data[1]);
        if (mode === "auto")
          assert.equal(await box.locator("thead th").count(), data[0] < 300 ? 3 : 4);
        if (data[1] > data[0]) {
          await box.evaluate((el) => (el.scrollLeft = 0));
          await box.focus();
          await page.keyboard.press("ArrowRight");
          await page.waitForFunction(() => document.querySelector(".viewport").scrollLeft > 0);
        }
        for (const radius of ["4", "16", "32"]) {
          await choose("Corner radius", radius);
          for (const shadow of ["flat", "soft", "deep"]) {
            await choose("Shadow", shadow);
            assert(
              await page.evaluate(
                (r) =>
                  document.documentElement.scrollWidth <= innerWidth &&
                  document.querySelector("details").open &&
                  [...document.querySelectorAll("article")].every(
                    (el) =>
                      el.scrollWidth <= el.clientWidth &&
                      getComputedStyle(el).borderRadius === r + "px",
                  ),
                radius,
              ),
            );
            checks++;
          }
        }
        if (width === "260" && screen === 320) {
          for (const mood of ["light", "golden", "dark"]) {
            await choose("Mood", mood);
            assert.deepEqual(
              await page.evaluate(async () =>
                (await window.axe.run()).violations.map((v) => [v.id, v.nodes[0].target]),
              ),
              [],
            );
            scans++;
          }
        }
      }
    }
  }
  assert.deepEqual(errors, []);
  console.log(checks, "layouts,", scans, "axe scans passed");
} finally {
  await browser.close();
  await server.close();
}
