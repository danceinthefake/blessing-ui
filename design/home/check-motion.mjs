import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
const page = await browser.newPage({ reducedMotion: "no-preference" });
const errors = [];
const action = page.locator(".study .primary");
const status = page.getByRole("status");
const motion = page.getByRole("checkbox", { name: "Expression animation" });
const samples = page.locator(".sample select");
const animations = () =>
  page
    .locator(".stage")
    .evaluateAll((els) => els.map((el) => el.getAnimations({ subtree: true }).length));
const idle = [0, 0, 0, 0];
try {
  page.setDefaultTimeout(4500);
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(server.resolvedUrls.local[0] + "#playground");
  await page.getByRole("link", { name: /Compare the four animations/ }).click();
  await action.waitFor();
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  await page.getByLabel("Slow preview").check();
  await status.evaluate((el) => {
    window.results = [];
    new MutationObserver(() => window.results.push(el.textContent)).observe(el, {
      subtree: true,
      characterData: true,
      childList: true,
    });
  });
  await action.press("Enter");
  assert.equal(await status.innerText(), "Read this session");
  assert.deepEqual(await animations(), [1, 2, 2, 1]);
  await page.waitForTimeout(80);
  await action.press("Space");
  assert.equal(await status.innerText(), "Still to read");
  assert(await action.evaluate((el) => el === document.activeElement));
  await page.waitForTimeout(1050);
  assert.deepEqual(await page.evaluate(() => window.results), [
    "Read this session",
    "Still to read",
  ]);
  assert.deepEqual(await animations(), idle);
  await action.click();
  await motion.uncheck();
  assert.deepEqual(await animations(), idle);
  for (let i = 0; i < 4; i++) {
    await samples.nth(i).selectOption({ label: "On" });
    await action.click();
    const expected = [...idle];
    expected[i] = [1, 2, 2, 1][i];
    assert.deepEqual(await animations(), expected);
    await samples.nth(i).selectOption({ label: "Off" });
    assert.deepEqual(await animations(), idle);
  }
  await motion.check();
  await action.click();
  assert.deepEqual(await animations(), idle);
  for (const sample of await samples.all()) await sample.selectOption({ label: "On" });
  await action.click();
  assert.deepEqual(await animations(), [1, 2, 2, 1]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByText(/system requests reduced motion/).waitFor();
  assert.deepEqual(await animations(), idle);
  const before = await status.innerText();
  await action.click();
  assert.notEqual(await status.innerText(), before);
  assert.deepEqual(await animations(), idle);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.getByLabel("Slow preview").uncheck();
  assert.deepEqual(await animations(), idle);
  for (const [index, width] of [320, 390, 768, 820, 1024, 1440].entries()) {
    await page.setViewportSize({ width, height: 800 });
    await page.getByLabel("Palette").selectOption({ index });
    await page.getByLabel("Mood").selectOption(["light", "golden", "dark"][index % 3]);
    const issues = await page.evaluate(async () => {
      const failures = (await window.axe.run()).violations.map((v) => [
        v.id,
        v.nodes[0].target,
        v.nodes[0].failureSummary,
      ]);
      if (document.documentElement.scrollWidth > innerWidth) failures.push("overflow");
      return failures;
    });
    if (issues.length) errors.push([width, issues]);
  }
  assert.deepEqual(errors, []);
  console.log(
    "Undo during motion, preference changes, 4 local overrides and 6 layout and axe scans passed",
  );
} finally {
  await browser.close();
  await server.close();
}
