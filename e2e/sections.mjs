import assert from "node:assert/strict";
import { ready } from "./site.mjs";

export async function checkSections(browser, base) {
  const page = await browser.newPage({
    viewport: { width: 320, height: 640 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  try {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", { value: undefined });
    });
    await page.goto(base + "/id/guide/palettes");
    await ready(page);
    await page.locator(".demo__toggle").first().press("Enter");
    await page.locator(".demo__code pre").first().waitFor();
    await fits(page, ".reading > table", ".demo__code pre");
    await targets(page, ".bless-palette__swatch, .demo__toggle");

    await page.goto(base + "/id/design/");
    await ready(page);
    await page.locator(".VPNavBarHamburger").press("Enter");
    await page.locator(".guide-menu summary").press("Enter");
    const brand = page.locator('.guide-menu a[href="/id/design/brand"]');
    await targets(page, ".guide-menu a");
    await brand.press("Enter");
    await page.waitForURL("**/id/design/brand");
    await fits(page, ".reading > table");

    await page.goto(base + "/blocks/");
    await ready(page);
    const search = page.locator(".component-index input");
    await search.fill("approval flow");
    await page.reload();
    await ready(page);
    assert.equal(await search.inputValue(), "approval flow");
    await page.locator('.component-index a[href="/blocks/timesheet"]').press("Enter");
    await page.waitForURL("**/blocks/timesheet");
    await ready(page);
    await checkSource(page);
    await page.setViewportSize({ width: 1366, height: 840 });
    const frame = page.locator(".block__frame");
    const desktop = await frame.boundingBox();
    await page.locator('[data-width="phone"]').press("Enter");
    assert.ok((await frame.boundingBox()).width < desktop.width);
    await page.locator('[data-width="desktop"]').press("Enter");
    assert.equal((await frame.boundingBox()).width, desktop.width);
  } finally {
    await page.close();
  }
}

async function checkSource(page) {
  const toggle = page.locator(".block__toggle");
  await toggle.tap();
  assert.equal(await toggle.getAttribute("aria-expanded"), "true");
  await targets(page, ".block__tabs button, .block__tabs select, .block-links a");
  const select = page.locator(".block__tabs select");
  const status = page.locator(".block__code [role=status]");
  await page.route("**/block-src/timesheet.json", (route) => route.abort(), { times: 1 });
  await select.selectOption("api.ts");
  await status.getByText(/Could not load/).waitFor();
  assert.equal(await select.inputValue(), "index.svelte");
  await select.selectOption("api.ts");
  await status.getByText(/^api.ts$/).waitFor();
  await fits(page, ".block__src", ".block__tabs");
  const fallback = page.locator(".block textarea");
  await page.locator('[data-copy="file"]').press("Enter");
  await fallback.waitFor();
  assert.equal(await fallback.inputValue(), await page.locator(".block__src code").textContent());
  assert.ok(await fallback.evaluate((el) => el === document.activeElement));
  await page.locator('[data-copy="all"]').press("Enter");
  await status.getByText(/Copy all files manually/).waitFor();
  assert.match(await fallback.inputValue(), /useTimesheet\.svelte\.ts/);
}

async function fits(page, ...selectors) {
  const measurements = await page.evaluate(
    (parts) => parts.map((part) => {
      const visible = [...document.querySelectorAll(part)].filter((el) => el.clientWidth);
      return { part, widths: visible.map((el) => el.scrollWidth - el.clientWidth) };
    }),
    ["html", ...selectors],
  );
  for (const { part, widths } of measurements) {
    assert.ok(widths.length, "Expected visible " + part);
    assert.ok(Math.max(...widths) <= 1, part + " overflow " + widths);
  }
}

async function targets(page, selector) {
  const sizes = await page.locator(selector).evaluateAll((nodes) =>
    nodes.map((el) => Math.min(el.offsetWidth, el.offsetHeight)),
  );
  assert.ok(sizes.length && Math.min(...sizes) >= 44, selector + " targets " + sizes);
}
