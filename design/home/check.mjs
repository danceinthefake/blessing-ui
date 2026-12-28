import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { start } from "./serve.mjs";
const server = await start();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const [hash, index] of [
    ["", 1],
    ["#a", 0],
    ["#c", 2],
    ["#b", 1],
  ]) {
    await page.goto(server.resolvedUrls.local[0] + hash);
    await page.locator('.page[data-study="' + index + '"]').waitFor();
  }
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const select = async (i) => page.locator(".compare button").nth(i).click();
  await page.getByRole("button", { name: "Try a component" }).press("Enter");
  assert(await page.locator(".demo").evaluate((el) => el === document.activeElement));
  await button("Send for review").press("Space");
  await select(0);
  await button("Timesheet").click();
  await button("Send for approval").click();
  await select(2);
  await button("Retry delivery").click();
  await page.getByText(/Approval is pending/).waitFor();
  await button("Chapter").click();
  await button("Retry delivery").click();
  await page.getByText(/Maya received/).waitFor();
  for (const colorScheme of ["light", "dark"]) {
    await page.emulateMedia({ colorScheme });
    for (let i = 0; i < 3; i++) {
      await select(i);
      for (let j = 0; j < 6; j++) {
        await page.getByLabel("Palette").selectOption({ index: j });
        await page.getByRole("combobox", { name: "Expression" }).selectOption({ index: j % 4 });
        await page.setViewportSize({ width: [320, 390, 800, 820, 1024, 1440][j], height: 900 });
        assert(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          [i, j].join(" "),
        );
        assert.equal(
          await page.locator(".example").getAttribute("data-bless-expression"),
          ["continuity", "composition", "dialogue", "narration"][j % 4],
        );
        const issues = await page.evaluate(async () =>
          (await window.axe.run()).violations.map((v) => [
            v.id,
            v.nodes.map((n) => [n.target, n.failureSummary]),
          ]),
        );
        if (issues.length) errors.push([colorScheme, i, j, issues]);
      }
    }
  }
  assert.deepEqual(errors, []);
  console.log(
    "36 light and dark preference layouts and axe scans, independent tasks, keyboard and Expression checks passed",
  );
} finally {
  await browser.close();
  await server.close();
}
