import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch();
try {
  const errors = [];
  for (const hasTouch of [true, false]) {
    const page = await browser.newPage({ hasTouch });
    page.on("pageerror", (e) => errors.push(e));
    await page.goto("http://127.0.0.1:4286");
    await page.waitForSelector("#title");
    await page.evaluate(() => document.fonts.ready);
    for (const width of hasTouch
      ? [320, 375, 768]
      : [700, 820, 1000, 1230, 1440]) {
      await page.setViewportSize({ width, height: 820 });
      await page.evaluate(() => {
        const click = (id, n) =>
          document.getElementById(id).children[n].click();
        for (let i = 0; i < 12; i++) {
          click("languages", Math.floor(i / 4));
          click("expressions", i % 4);
          click("swatches", i % 6);
          document.querySelector("#theme").click();
          const clipped = [
            ...document.querySelectorAll(
              ".settings, .grid, .grid section, .bar, .sample",
            ),
          ].find((el) => el.scrollWidth > el.clientWidth + 2);
          if (clipped || document.body.scrollWidth > innerWidth)
            throw Error(
              "overflow " +
                innerWidth +
                " " +
                i +
                " " +
                clipped?.innerText.slice(0, 50),
            );
        }
      });
    }
    await page.click("#blind");
    assert.equal(await page.locator(".illustration").isVisible(), false);
    await page.fill("#title", "  ");
    assert(await page.isDisabled("#review"));
    await page.fill("#title", "Beyond the sky");
    assert.equal(await page.innerText("#cardTitle"), "Beyond the sky");
    await page.click("#save");
    await page.fill("#title", "Temporary");
    await page.click("#restore");
    assert.equal(await page.inputValue("#title"), "Beyond the sky");
    await page.check("#team");
    await page.uncheck("#feedback");
    await page.click("#review");
    await page.keyboard.press("Escape");
    assert.equal(
      await page.evaluate(() => document.activeElement.id),
      "review",
    );
    await page.click("#review");
    await page.click("#inside .main");
    assert.match(await page.innerText("#cardState"), /team/);
    await page.click("#overview");
    await page.keyboard.press("ArrowRight");
    assert.match(await page.innerText("#panel"), /team/);
    await page.click("#card");
    await page.click("#cancel");
    await page.click("#dismiss");
    await page.click("#replay");
    assert(await page.isVisible("#notice"));
    for (let n = 0; n < 3; n++) await page.click("#advance");
    assert.equal(await page.innerText("#percent"), "100%");
    await page.click("#notes");
    assert.equal(await page.locator("#inside li").count(), 6);
    await page.keyboard.press("Escape");
    await page
      .getByRole("button", { name: "Button motion", exact: true })
      .click();
    await page.click("#save");
    assert(
      await page
        .locator(".sample")
        .first()
        .evaluate((el) => !el.classList.contains("playing")),
    );
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForSelector("#motion:disabled");
    assert.equal(await page.locator(".playing").count(), 0);
    await page.close();
  }
  assert.deepEqual(errors, []);
  console.log(
    "Passed 12 layouts at 8 widths, touch and desktop interactions, keyboard, focus return and reduced motion.",
  );
} finally {
  await browser.close();
}
