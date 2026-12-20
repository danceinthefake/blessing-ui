import { chromium } from "playwright";
import assert from "node:assert/strict";
import { start } from "./serve.mjs";
import { once } from "node:events";
const server = start();
await once(server, "listening");
const browser = await chromium.launch();
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(2500);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e));
  await p.goto("http://127.0.0.1:" + server.address().port + "/");
  const go = async (n) => {
    await p.click('nav a[href="#' + n + '"]');
    await p.waitForSelector('nav a[href="#' + n + '"][aria-current]');
  };
  const count = await p.locator("nav a").count();
  for (let n = 6; n < 6 + count; n++) {
    await go(n);
    for (const width of [320, 768, 1280]) {
      await p.setViewportSize({ width, height: 840 });
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "overflow " + n + " " + width,
      );
    }
  }
  await go(6);
  await p.click("#blind");
  for (const n of ["0", "1", "2"]) {
    await p.selectOption("#language", n);
    await p.click("#cards button");
    assert.equal(await p.locator("#cards button:disabled").count(), 12);
    await p.click("#reset");
  }
  await p.selectOption("#version", "1");
  assert.equal(await p.locator(".e4").count(), 4);
  assert.deepEqual(errors, []);
  console.log("Passed studies 06–" + (5 + count));
} finally {
  await browser.close();
  server.close();
}
