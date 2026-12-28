import assert from "node:assert/strict";
import { chromium } from "playwright";
import { expressions } from "./expression.ts";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 360, height: 900 } });
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForSelector("html[data-ready]");
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.clock.pauseAt(new Date("2026-01-01T00:01:00Z"));
  for (const story of ["Chapter review", "Payroll"]) {
    await page.getByRole("button", { name: story, exact: true }).click();
    for (const expression of expressions) {
      await page.click(`[data-choice="${expression}"]`);
      await checkReview(page, story);
      await checkAlternatives(page, story);
    }
  }
  console.log("32 save paths, 8 deferrals and 4 declined edits passed across all four Expressions");
} finally {
  await browser.close();
  await server.close();
}

async function checkReview(page, story) {
  const card = page.locator("article:visible");
  const action = card.locator(".primary");
  const status = card.getByRole("status");
  const chapter = story === "Chapter review";
  const counts = () => page.locator("[data-counts]:visible span").allInnerTexts();
  const stage = () => card.getAttribute("data-stage");
  const activate = () => action.press("Enter");
  const top = () => action.evaluate((node) => node.offsetTop);
  for (const interruption of ["none", "save", "delivery", "receipt"]) {
    await page.locator(".simulation select:visible").selectOption(interruption);
    const reduced = interruption === "save";
    await page.emulateMedia({ reducedMotion: reduced ? "reduce" : "no-preference" });
    const initialTop = await top();
    await activate();
    assert.equal(await stage(), "saving");
    assert.equal(await action.getAttribute("aria-busy"), "true");
    assert.match(await action.innerText(), /Saving/);
    await checkSpinner(action, reduced);
    await page.keyboard.press("Enter");
    await page.clock.fastForward(360);
    if (interruption === "save") {
      assert.equal(await stage(), "saveError");
      assert.match(await status.innerText(), /Nothing was sent/);
      assert.deepEqual(await counts(), ["0 saves", "0 attempts"]);
      await activate();
      await page.clock.fastForward(360);
    }
    assert.equal(await stage(), "sending");
    assert.match(await action.innerText(), chapter ? /Sending reply/ : /Submitting request/);
    assert.match(await status.innerText(), chapter ? /private draft 5/ : /9 hours saved locally/);
    assert.equal(await top(), initialTop, "Keep the pending action in place");
    await page.keyboard.press("Enter");
    await page.clock.fastForward(720);
    if (interruption === "delivery" || interruption === "receipt") {
      assert.equal(await stage(), interruption === "delivery" ? "failed" : "unknown");
      assert.match(
        await status.innerText(),
        interruption === "receipt" ? /Delivery unknown/ : chapter ? /did not receive/ : /didn’t receive/,
      );
      assert.match(
        await action.innerText(),
        interruption === "delivery" ? /Retry/ : /Check delivery/,
      );
      assert.deepEqual(await counts(), ["1 save", "1 attempt"]);
      assert.equal(await top(), initialTop, "Keep the recovery action in place");
      await activate();
      await page.clock.fastForward(720);
    }
    assert.equal(await stage(), "received");
    assert.equal(await top(), initialTop, "Keep the final action in place");
    assert.match(
      await status.innerText(),
      chapter ? /still has revision 4/ : /Awaiting manager approval/,
    );
    assert.deepEqual(await counts(), [
      "1 save",
      interruption === "delivery" ? "2 attempts" : "1 attempt",
      ...(interruption === "receipt" ? ["1 check"] : []),
    ]);
    assert(await action.evaluate((node) => node === document.activeElement));
    await activate();
  }
}

async function checkAlternatives(page, story) {
  const card = page.locator("article:visible");
  const action = card.locator(".primary");
  const counts = page.locator("[data-counts]:visible span");
  await card.getByRole("button", { name: "Later" }).press("Enter");
  assert.equal(await card.getAttribute("data-stage"), "deferred");
  assert.deepEqual(await counts.allInnerTexts(), ["0 saves", "0 attempts"]);
  await action.press("Enter");
  if (story !== "Chapter review") return;

  await page.locator(".simulation select:visible").selectOption("delivery");
  await card.getByRole("button", { name: "Decline and reply" }).press("Enter");
  await page.clock.fastForward(720);
  assert.equal(await card.getAttribute("data-stage"), "failed");
  assert(await action.evaluate((node) => node === document.activeElement));
  await page.keyboard.press("Enter");
  await page.clock.fastForward(720);
  assert.equal(await card.getAttribute("data-stage"), "received");
  assert.match(await card.locator(".bless-alert").innerText(), /Draft unchanged/);
  assert.deepEqual(await counts.allInnerTexts(), ["0 saves", "2 attempts"]);
  await action.press("Enter");
}

// Seek CSS animations separately from the simulated save and delivery timers.
async function checkSpinner(action, reduced) {
  const sample = await action.locator(".bless-spinner").evaluate((spinner) => {
    const animations = spinner.getAnimations();
    function opacityAt(time) {
      for (const animation of animations) {
        animation.pause();
        animation.currentTime = time;
      }
      return Number(getComputedStyle(spinner).opacity);
    }
    return {
      early: opacityAt(100),
      visible: opacityAt(220),
      spins: animations.some((animation) => animation.animationName === "bless-spin"),
    };
  });
  assert.equal(sample.early, 0);
  assert(sample.visible > 0);
  assert.equal(sample.spins, !reduced);
}
