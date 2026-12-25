import assert from "node:assert/strict";
import { chromium } from "playwright";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const modes = ["continuity", "composition", "dialogue", "narration"];
const panels = page.locator(".panels");
const status = panels.getByRole("status");
const action = panels.getByRole("button", { name: "Finish delivery" });
const errors = [];
try {
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => errors.push(e.message));
  for (const route of ["chapter", "correction"]) {
    for (const reduced of [true, false]) await exercise(route, reduced);
  }
  assert.deepEqual(errors, []);
  console.log("48 direct Expression changes passed during held deliveries");
} finally {
  await browser.close();
  await server.close();
}

async function exercise(route, reduced) {
  await page.emulateMedia({ reducedMotion: reduced ? "reduce" : "no-preference" });
  await page.goto(server.resolvedUrls.local[0] + "?reduce=" + reduced + "#" + route);
  assert(await page.evaluate(async () => (await document.fonts.load("16px Inter")).length > 0));
  await page.getByLabel("Panel width").selectOption("260px");
  await page.getByLabel("Expression animation").setChecked(reduced);
  await panels.locator("select").selectOption("pending");
  await panels.locator(".bless-button").first().press("Enter");
  await action.waitFor();
  const held = await action.elementHandle();
  const message = await status.innerText();
  assert.match(message, /in progress/);
  await status.evaluate((el) => {
    window.results = [];
    new MutationObserver(() => window.results.push(el.textContent)).observe(el, {
      subtree: true,
      childList: true,
      characterData: true,
    });
  });
  for (const from of modes) {
    for (const to of modes.filter((mode) => mode !== from)) {
      await change(from);
      await held.evaluate((el) => el.scrollIntoView({ block: "center" }));
      await change(to);
      const result = await held.evaluate((el) => {
        const bounds = el.getBoundingClientRect();
        return {
          focused: document.activeElement === el,
          visible: bounds.top >= 0 && bounds.bottom <= innerHeight,
          mode: el.dataset.blessExpression,
          animations: el.closest(".panels").getAnimations({ subtree: true }).length,
          results: window.results,
        };
      });
      assert.deepEqual(
        result,
        { focused: true, visible: true, mode: to, animations: 0, results: [] },
        [route, from, to, JSON.stringify(result)].join(" "),
      );
      assert.equal(await status.innerText(), message);
    }
  }
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => window.results.length > 0);
  assert.deepEqual(await page.evaluate(() => window.results), [await status.innerText()]);
  if (route === "chapter") {
    assert.match(await status.innerText(), /Maya received/);
    assert.match(await panels.locator(".record").innerText(), /Edits 1 · Reply attempts 1/);
    return;
  }
  assert.match(await status.innerText(), /Approval is pending/);
  assert.deepEqual(await panels.locator(".submission dd").allInnerTexts(), ["1", "1"]);
}

// Simulate an application setting change without moving keyboard focus to the toolbar.
async function change(mode) {
  await page.locator(".expression").evaluate((el, mode) => {
    el.value = mode;
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }, mode);
  await page.waitForFunction(
    (mode) => document.querySelector(".panels").dataset.expression === mode,
    mode,
  );
}
