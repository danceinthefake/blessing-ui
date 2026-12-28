import assert from "node:assert/strict";
import { chromium, firefox } from "playwright";
import { start } from "./serve.mjs";

const engine = process.argv.includes("--firefox") ? firefox : chromium;
const [browser, server] = await Promise.all([engine.launch(), start()]);
const page = await browser.newPage({ hasTouch: true });
const action = page.locator(".study .primary");
const samples = page.locator(".sample");
// Include widths where the action used to wrap or jump across the toolbar.
const sizes = [
  [320, 640],
  [390, 844],
  [500, 800],
  [760, 720],
  [761, 720],
  [844, 390],
  [880, 840],
  [921, 800],
  [1366, 768],
];
let reversals = 0;

try {
  page.setDefaultTimeout(5000);
  for (const passage of ["chapter", "handover"]) {
    for (const preference of ["on", "off", "reduce"]) {
      await open(passage, preference);
      for (const [width, height] of sizes) {
        await page.setViewportSize({ width, height });
        await reverseAtSamePoint(preference);
      }
    }
  }
  console.log(engine.name(), reversals, "same-point reversals passed");
} finally {
  await browser.close();
  await server.close();
}

async function open(passage, preference) {
  await page.emulateMedia({
    reducedMotion: preference === "reduce" ? "reduce" : "no-preference",
  });
  const url = new URL(server.resolvedUrls.local[0]);
  url.searchParams.set("passage", passage);
  if (preference === "off") url.searchParams.set("motion", "false");
  url.hash = "motion";
  await page.goto(url.href);
  await action.waitFor();
  await page.evaluate(() => document.fonts.ready);
  assert.equal(
    await page.locator(".controls-row strong").innerText(),
    passage === "chapter" ? "The last train" : "Friday handover",
  );
  const enabled = preference === "on";
  assert.equal(
    await page.getByLabel("Expression animation").isChecked(),
    preference !== "off",
  );
  assert.deepEqual(
    await samples.locator(".caption strong").allInnerTexts(),
    enabled ? ["140 ms", "240 ms", "240 ms", "240 ms"] : Array(4).fill("Off"),
  );
  await checkCues(enabled);
}

async function checkCues(enabled) {
  // Inspect the first update before the shortest cue can finish between browser calls.
  const timings = await action.evaluate(async (button) => {
    const status = document.querySelector(".study [role=status]");
    button.click();
    await Promise.resolve();
    if (status.textContent !== "Read this session")
      throw Error("Delayed result");
    const animations = document
      .querySelector(".samples")
      .getAnimations({ subtree: true });
    const cues = animations.map(({ effect }) => {
      const { duration, delay } = effect.getTiming();
      return [effect.target.classList[0], duration, delay];
    });
    await Promise.all(animations.map((cue) => cue.finished));
    button.click();
    await Promise.resolve();
    await Promise.all(
      document
        .querySelector(".samples")
        .getAnimations({ subtree: true })
        .map((cue) => cue.finished),
    );
    return cues;
  });
  assert.deepEqual(
    timings,
    enabled
      ? [
          ["dot-marker", 140, 0],
          ["left", 240, 0],
          ["right", 240, 0],
          ["question", 120, 0],
          ["answer", 120, 120],
          ["stroke", 240, 0],
        ]
      : [],
  );
}

async function reverseAtSamePoint(preference) {
  // Bring a different sample under the sticky action without refocusing it between taps.
  const stage = samples.nth(reversals % 4).locator(".stage");
  await stage.evaluate((el) => el.scrollIntoView({ block: "center" }));
  const bounds = await action.boundingBox();
  const preview = await stage.boundingBox();
  assert(
    await action.evaluate(
      (el) => el.offsetHeight >= 44 && el.offsetWidth >= 44,
    ),
  );
  assert(bounds.y >= 0);
  assert(preview.y >= bounds.y + bounds.height);
  assert(preview.y + preview.height <= page.viewportSize().height);
  const x = bounds.x + bounds.width / 2;
  const y = bounds.y + bounds.height / 2;
  const before = await page.evaluate(anchors);
  for (const read of [true, false]) {
    await page.touchscreen.tap(x, y);
    const expected = read ? "Read this session" : "Still to read";
    assert.equal(await page.getByRole("status").innerText(), expected);
    assert.deepEqual(
      await samples.locator(".answer").allInnerTexts(),
      Array(4).fill(expected),
    );
    assert.equal(
      await action.innerText(),
      read ? "Mark as unread" : "Mark as read",
    );
    assert.deepEqual(await page.evaluate(anchors), before);
    if (preference !== "on") {
      assert.equal(
        await samples.evaluateAll(
          (els) =>
            els.flatMap((el) => el.getAnimations({ subtree: true })).length,
        ),
        0,
      );
    }
  }
  reversals++;
}

function anchors() {
  // Dialogue intentionally lifts its prompt. Compare layout before transforms.
  return Array.from(
    document.querySelectorAll(".study .primary,.track,.question,.stage"),
    (el) => [
      el.classList[0],
      el.offsetLeft,
      el.offsetTop,
      el.offsetWidth,
      el.offsetHeight,
    ],
  );
}
