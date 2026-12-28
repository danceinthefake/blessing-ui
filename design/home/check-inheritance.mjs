import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { start } from "./serve.mjs";
const server = await start();
const browser = await chromium.launch();
const page = await browser.newPage({ reducedMotion: "reduce" });
const errors = [];
const button = (name) => page.getByRole("button", { name, exact: true });
const app = page.locator(".expression");
const section = page.locator(".chain select").first();
const component = page.locator(".chain select").last();
const modes = ["continuity", "composition", "dialogue", "narration"];
try {
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(server.resolvedUrls.local[0] + "#chapter");
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  await page.locator(".editor select").selectOption("pending");
  await button("Apply and reply").press("Enter");
  await exercise("chapter", ".bless-diff");
  await button("Finish delivery").press("Enter");
  assert.match(await page.locator(".editor .status").innerText(), /Maya received/);
  assert.match(await page.locator(".record").innerText(), /Edits 1 · Reply attempts 1/);
  await button("Start again").click();
  await button("Decline and reply").click();
  await button("Finish delivery").click();
  assert.match(await page.locator(".record").innerText(), /Edits 0 · Reply attempts 1/);
  const last = await app.inputValue();
  await page.evaluate(() => (location.hash = "correction"));
  await page.locator(".submission select").selectOption("pending");
  await button("Save and submit").press("Enter");
  assert.equal(await app.inputValue(), last);
  await exercise("submission", ".submission button");
  await button("Finish delivery").press("Enter");
  assert.match(await page.locator(".submission .status").innerText(), /Approval is pending/);
  await checkCounts();
  await button("Review as Bayu").press("Enter");
  const field = page.getByRole("textbox");
  await field.fill("Check the handover.");
  assert.equal(await app.inputValue(), last);
  await exercise("review", ".bless-approval");
  await button("Approve 23 h").press("Enter");
  assert.match(await page.locator(".bless-approval__note").innerText(), /Check the handover/);
  assert.deepEqual(errors, []);
  console.log(
    "72 inheritance states and 12 axe scans passed with two held deliveries and a review note",
  );
} finally {
  await browser.close();
  await server.close();
}
async function exercise(stage, selector) {
  if (await page.locator(".inheritance:not([open])").count())
    await page.locator(".inheritance summary").press("Enter");
  const target = page.locator(selector);
  const initial = await target.elementHandle();
  const status = page.locator(".panels [role=status]");
  const text = await status.innerText();
  await status.evaluate((el) => {
    window.changes = 0;
    new MutationObserver(() => window.changes++).observe(el, {
      subtree: true,
      childList: true,
      characterData: true,
    });
  });
  for (const [i, base] of modes.entries()) {
    await page.setViewportSize({ width: [320, 390, 820, 1280][i], height: 900 });
    const local = modes[(i + 1) % 4],
      fixed = modes[(i + 2) % 4],
      changed = modes[(i + 3) % 4];
    await app.selectOption(base);
    await verify(base, base);
    await section.selectOption(local);
    await verify(local, local);
    await component.selectOption(fixed);
    await verify(local, fixed);
    await section.selectOption(changed);
    await verify(changed, fixed);
    const issues = await page.evaluate(async () =>
      (await window.axe.run()).violations.map((v) => [
        v.id,
        v.nodes[0].target,
        v.nodes[0].failureSummary,
      ]),
    );
    if (issues.length) errors.push([stage, i, issues]);
    await component.selectOption({ index: 0 });
    await verify(changed, changed);
    await section.selectOption({ index: 0 });
    await verify(base, base);
  }
  async function verify(scope, result) {
    assert(await initial.evaluate((el) => el.isConnected));
    assert.equal(await page.locator(".panels").getAttribute("data-expression"), scope);
    assert.equal(await target.getAttribute("data-bless-expression"), result);
    assert.equal(
      await page.locator(".panels .bless-button").first().getAttribute("data-bless-expression"),
      stage === "submission" ? result : scope,
    );
    assert.equal(await status.innerText(), text);
    assert.equal(await page.evaluate(() => window.changes), 0);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (stage === "submission") return checkCounts();
    if (stage === "chapter")
      assert.match(await page.locator(".record").innerText(), /Edits 1 · Reply attempts 1/);
    else assert.equal(await page.getByRole("textbox").inputValue(), "Check the handover.");
  }
}
async function checkCounts() {
  assert.deepEqual(await page.locator(".submission dd").allInnerTexts(), ["1", "1"]);
  assert.equal(await page.locator("tfoot td").last().innerText(), "23 h");
}
