import assert from "node:assert/strict";
import { chromium, firefox } from "playwright";
import { expressions } from "./settings.ts";
import { start } from "./serve.mjs";

const engine = process.argv.includes("--firefox") ? firefox : chromium;
const outcomes = {
  1: ["received", "review", "review"],
  2: ["failed", "sending", "received"],
  3: ["unresolved", "checking", "unresolved"],
};

async function check(page, url, code, input) {
  const [result, next, end] = outcomes[code];
  const touch =
    input === "touch" ? await page.context().newCDPSession(page) : null;
  await page.goto(url);
  const button = page.locator("button.primary");
  const card = page.locator("article");
  const stage = async (expected) =>
    assert.equal(
      await card.getAttribute("data-stage"),
      expected,
      input + " " + url,
    );
  await button.waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.clock.pauseAt(new Date("2026-01-01T00:01:00Z"));
  await button.press("Enter");
  await page.clock.fastForward(360);
  await page.clock.fastForward(720);
  await stage("unknown");
  await button.press("Enter");
  await page.clock.fastForward(720);
  await stage("unresolved");
  await button.press("Enter");
  await page.clock.fastForward(450);
  await stage("checking");

  // Require a real click on the same button. A release outside it proves nothing.
  await button.evaluate((node) => {
    node.scrollIntoView({ block: "center", behavior: "instant" });
    window.releases = [];
    document.addEventListener("click", (event) => {
      if (event.isTrusted && node.contains(event.target))
        window.releases.push(event.defaultPrevented);
    });
  });
  const rect = await button.boundingBox();
  const x = rect.x + rect.width / 2;
  const y = rect.y + rect.height / 2;
  if (touch) {
    await touch.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x, y }],
    });
  } else {
    await page.mouse.move(x, y);
    await page.mouse.down();
  }
  await page.clock.fastForward(270);
  await stage(result);
  if (touch)
    await touch.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
  else await page.mouse.up();
  const clicks = () => page.evaluate(() => window.releases);
  await stage(result);
  assert.deepEqual(await clicks(), [true], input + " " + url);

  if (touch) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
  await stage(next);
  assert.deepEqual(await clicks(), [true, false], input + " " + url);
  await page.clock.fastForward(720);
  await stage(end);
}

const browser = await engine.launch();
const server = await start();
try {
  for (const input of engine === firefox ? ["mouse"] : ["mouse", "touch"]) {
    const context = await browser.newContext({
      hasTouch: input === "touch",
      viewport: { width: input === "touch" ? 360 : 1280, height: 900 },
      reducedMotion: input === "touch" ? "reduce" : "no-preference",
    });
    const errors = [];
    context.on("weberror", (event) => errors.push(event.error().message));
    let count = 0;
    for (const task of ["writer", "payroll"]) {
      for (const lang of ["en", "id"]) {
        for (const expression of expressions) {
          for (const code of Object.keys(outcomes)) {
            const query = new URLSearchParams({
              task,
              lang,
              expression,
              case: code,
            });
            const page = await context.newPage();
            await check(
              page,
              server.resolvedUrls.local[0] + "session.html?" + query,
              code,
              input,
            );
            await page.close();
            count++;
          }
        }
      }
    }
    assert.deepEqual(errors, []);
    console.log(
      engine.name(),
      input,
      count,
      "held releases blocked and fresh presses accepted",
    );
    await context.close();
  }
} finally {
  await browser.close();
  await server.close();
}
