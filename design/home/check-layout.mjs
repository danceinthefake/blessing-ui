import assert from "node:assert/strict";
import { chromium, firefox } from "playwright";
import { start } from "./serve.mjs";

const engine = process.argv.includes("--firefox") ? firefox : chromium;
const [server, browser] = await Promise.all([start(), engine.launch()]);
const page = await browser.newPage({ hasTouch: true });
const base = server.resolvedUrls.local[0];
const sizes = [
  [320, 640],
  [360, 720],
  [390, 844],
  [430, 900],
  [600, 800],
  [768, 840],
  [800, 800],
  [801, 800],
  [920, 800],
  [921, 800],
  [1024, 768],
  [1366, 840],
];

try {
  page.setDefaultTimeout(6000);
  await open("#b");
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => window.scrollTo(0, 0));
    await Promise.all([inView(".intro .primary"), inView(".intro button")]);
    await jump(".intro button", ".demo", ".settings", "select");
    await inView(".demo .tabs");
  }

  await open("#playground");
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    assert.equal(
      await page.locator(".bench .jump:visible").count(),
      width <= 920 ? 2 : 0,
    );
    if (width > 920) continue;
    await jump(
      ".controls .jump",
      ".output",
      ".choices",
      ".choices button:first-child",
    );
    await jump(".output .jump", ".controls", ".control-head", ".jump");
  }
  console.log(
    `${engine.name()} passed both opening actions and stacked playground navigation`,
  );
} finally {
  await browser.close();
  await server.close();
}

async function open(hash) {
  await page.goto(base + hash);
  await page.locator("main:visible h1").waitFor();
  await page.evaluate(() => document.fonts.ready);
}

async function jump(from, to, firstRow, firstControl) {
  await page.locator(from).press("Enter");
  assert(
    await page.locator(to).evaluate((el) => el === document.activeElement),
  );
  // The example must be visible before Tab can scroll the first control into view.
  await inView(to + " " + firstRow);
  await page.keyboard.press("Tab");
  await inView(to + " " + firstControl + ":focus");
}

async function inView(selector) {
  const box = await page.locator(selector).boundingBox();
  const { width, height } = page.viewportSize();
  assert(
    box &&
      box.y >= 0 &&
      box.y + box.height <= height &&
      box.x >= 0 &&
      box.x + box.width <= width,
    `${selector} outside ${width} × ${height} at ${JSON.stringify(box)}`,
  );
}
