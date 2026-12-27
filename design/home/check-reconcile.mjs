import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(server.resolvedUrls.local[0] + "#surfaces");
  await page.locator('[href="#reconcile"]').click();
  await page.getByRole("heading", { name: "Still 22 hours." }).waitFor();
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  await page.evaluate(() => document.fonts.ready);
  const choose = (name, value) => page.getByRole("combobox", { name }).selectOption(value);
  const checks = page.getByRole("checkbox");
  const status = page.getByRole("status");
  const toggle = async (index) => {
    const field = checks.nth(index);
    await field.focus();
    await page.keyboard.press("Space");
    assert(await field.evaluate((el) => document.activeElement === el));
  };
  let scans = 0;
  for (const screen of [1440, 320]) {
    await page.setViewportSize({ width: screen, height: 960 });
    for (const width of ["260", "360", "560"]) {
      await choose("Panel limit", width);
      for (const language of ["en", "id"]) {
        await choose("Example language", language);
        const id = language === "id";
        await toggle(0);
        assert(await checks.nth(2).isChecked());
        await choose("Panel limit", width === "260" ? "560" : "260");
        await choose("Example language", id ? "en" : "id");
        assert(await checks.nth(0).isChecked());
        await choose("Panel limit", width);
        await choose("Example language", language);
        await toggle(3);
        assert.match(await status.innerText(), id ? /2 dari 2.*Menunggu/ : /2 of 2.*pending/);
        assert.equal(await checks.count(), 4);
        for (const i of [0, 1, 2, 3]) {
          assert(await checks.nth(i).isChecked());
          assert.match(await checks.nth(i).locator("..").innerText(), i % 2 ? /\+1 / : /−1 /);
        }
        const panels = await page.locator("article").evaluateAll((articles) =>
          articles.map((el) => ({
            height: el.offsetHeight,
            lines: [...el.querySelectorAll(".note > span")]
              .filter((s) => s.offsetHeight)
              .map(
                (s) =>
                  (s.offsetHeight - s.querySelector("b").offsetHeight) /
                  parseFloat(getComputedStyle(s).lineHeight),
              ),
            totals: [...el.querySelectorAll("tfoot td")].slice(0, 2).map((t) => t.innerText),
          })),
        );
        for (const { totals } of panels)
          assert.deepEqual(totals, Array(2).fill(id ? "22 jam" : "22 h"));
        if (screen === 1440)
          console.log(
            width,
            language,
            panels.map(({ height, lines }) => [height, ...lines]),
          );
        for (const mood of ["light", "golden", "dark"]) {
          await choose("Mood", mood);
          assert(
            await page.evaluate(
              () =>
                document.documentElement.scrollWidth <= innerWidth &&
                [...document.querySelectorAll("article,.note")].every(
                  (el) => el.scrollWidth <= el.clientWidth,
                ),
            ),
          );
          assert.deepEqual(
            await page.evaluate(async () =>
              (await window.axe.run()).violations.map((v) => [v.id, v.nodes[0].target]),
            ),
            [],
          );
          scans++;
        }
        await page.getByRole("button", { name: "Reset checks" }).click();
        assert.equal(await page.getByRole("checkbox", { checked: true }).count(), 0);
      }
    }
  }
  assert.deepEqual(errors, []);
  console.log(scans, "paired layouts and axe scans passed");
} finally {
  await browser.close();
  await server.close();
}
