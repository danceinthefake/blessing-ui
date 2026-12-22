import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { start } from "./serve.mjs";
const server = await start();
const browser = await chromium.launch();
const page = await browser.newPage({ reducedMotion: "reduce" });
const errors = [];
const button = (name) => page.getByRole("button", { name, exact: true });
const inspect = button("Inspect Button");
const dialog = page.getByRole("dialog", { name: "Button API" });
const action = page.locator(".demo-actions .bless-button");

try {
  page.setDefaultTimeout(4000);
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(server.resolvedUrls.local[0] + "#b");
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  for (const [index, expression] of [
    "continuity",
    "composition",
    "dialogue",
    "narration",
  ].entries()) {
    await page.setViewportSize({ width: [320, 390, 820, 1280][index], height: 700 });
    await page.getByLabel("Mood").selectOption(["light", "golden", "dark", "light"][index]);
    await page.locator(".settings select").selectOption(expression);
    for (const topic of ["Chapter", "Timesheet"]) {
      await button(topic).click();
      for (const stage of ["Send", "Retry", "Delivered"]) {
        await checkStage(stage, expression);
        await page.keyboard.press("Enter");
      }
    }
  }
  assert.deepEqual(errors, []);
  console.log("24 Button reference cases passed across both stories, all stages and Expressions");
} finally {
  await browser.close();
  await server.close();
}

async function checkStage(stage, expression) {
  const label = (await action.innerText()).trim();
  const status = await page.locator(".inside p").innerText();
  await action.focus();
  await page.keyboard.press("Tab");
  await focused(inspect);
  await page.keyboard.press("Enter");
  await dialog.waitFor();
  assert.equal(await dialog.getAttribute("data-bless-expression"), expression);
  assert.equal(await dialog.locator("[aria-current=step]").innerText(), stage);
  assert((await dialog.locator("pre").innerText()).includes(label));
  assert((await dialog.innerText()).includes(status));
  assert(
    await dialog
      .locator(".api-note")
      .evaluate((el) => el.scrollWidth <= el.clientWidth && el.scrollTop === 0),
  );
  for (const target of [inspect, action, button("Close"), button("Return to “" + label + "”")]) {
    const box = await target.boundingBox();
    assert(box.height >= 44 && box.width >= 44, JSON.stringify(box));
  }
  const violations = await page.evaluate(async () =>
    (await window.axe.run()).violations.map((v) => [v.id, v.nodes[0].failureSummary]),
  );
  if (violations.length) errors.push([stage, expression, violations]);
  if (await dialog.locator(".bless-modal__panel").evaluate((el) => el === document.activeElement))
    await page.keyboard.press("Tab");
  await focused(button("Close"));
  await page.keyboard.press("Tab");
  await focused(dialog.locator(".api-note"));
  await page.keyboard.press("End");
  await page.waitForFunction(
    (el) => el.scrollHeight <= el.clientHeight || el.scrollTop > 0,
    await dialog.locator(".api-note").elementHandle(),
  );
  await page.keyboard.press("Tab");
  await focused(button("Return to “" + label + "”"));
  await page.keyboard.press("Escape");
  await focused(inspect);
  await inspect.click();
  await dialog.waitFor();
  assert.equal(await dialog.locator(".api-note").evaluate((el) => el.scrollTop), 0);
  await button("Return to “" + label + "”").click();
  await focused(action);
  assert.equal(await page.locator(".inside p").innerText(), status);
  assert.equal((await action.innerText()).trim(), label);
}

async function focused(locator) {
  await page.waitForFunction((el) => el === document.activeElement, await locator.elementHandle());
}
