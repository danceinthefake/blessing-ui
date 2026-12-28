import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(err));
  await page.goto("http://127.0.0.1:4285/");
  await page.waitForSelector(".diff");
  for (const width of [320, 375, 600, 840, 1280]) {
    await page.setViewportSize({ width, height: 820 });
    await page.evaluate(() => {
      const click = (id, n) => document.getElementById(id).children[n].click();
      for (let i = 0; i < 36; i++) {
        click("scenarios", Math.floor(i / 12));
        click("directions", Math.floor(i / 4) % 3);
        click("expressions", i % 4);
        click("colors", i % 6);
        if (
          document.body.scrollWidth > innerWidth ||
          document.querySelector("article").scrollWidth >
            document.querySelector("article").clientWidth + 1
        )
          throw Error("Overflow at width " + innerWidth + ", combination " + i);
      }
    });
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.waitForSelector("#motion:disabled");
  const click = (event) =>
    page.locator('[data-action="' + event + '"]').click({ timeout: 2500 });
  const challenge = async (id) => {
    await page.click("#challenge");
    await click(id);
  };
  for (const id of ["unknown", "stale", "locked", "offline"]) {
    await challenge(id);
    if (id === "unknown") await click("open");
    if (id === "stale") {
      await click("defer");
      await click("resume");
      await click("compare");
    }
    if (id === "locked") {
      await click("requested");
      continue;
    }
    await click("accept");
    if (id === "offline") await click("retryReply");
    await click("sent");
    assert.match(await page.locator(".status").innerText(), /Revision 5/);
  }
  await page.click("#reset");
  await page.locator("#directions button").nth(1).click();
  await click("switch");
  await click("defer");
  await page.locator("#directions button").last().click();
  await click("resume");
  await click("decline");
  assert.match(await page.locator(".beat").innerText(), /Original kept/);
  await page.click("#guide");
  await page.keyboard.press("Escape");
  assert.equal(await page.evaluate(() => document.activeElement.id), "guide");
  assert.deepEqual(errors, []);
  console.log(
    "Passed 36 combinations at five widths, interruptions, deferral, reduced motion, and dialog focus.",
  );
} finally {
  await browser.close();
}
