import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
const page = await browser.newPage({ colorScheme: "dark", reducedMotion: "reduce" });
const errors = [];
const button = (name) => page.getByRole("button", { name, exact: true });
const inspect = button("Inspect ApprovalFlow");
const flow = page.locator(".bless-approval");
const note = page.getByRole("textbox", { name: "Note for Rina (optional)" });
const dialog = page.getByRole("dialog", { name: "ApprovalFlow API" });
const again = button("Review again");
const expressions = ["continuity", "composition", "dialogue", "narration"];
try {
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(server.resolvedUrls.local[0] + "#explore");
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  await button("Approve hours").click();
  await button("Explore Timesheet").click();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: /Review the extra hour/ })
    .click();
  await note.waitFor();
  await focused(page.locator(".sheet h1"));
  assert.deepEqual(await page.locator(".sheet tfoot td").allTextContents(), ["22 h", "23 h"]);
  assert.deepEqual(await page.locator(".sheet .changed td").allTextContents(), ["8 h", "9 h"]);
  for (const [index, expression] of expressions.entries()) {
    await page.setViewportSize({ width: [320, 390, 900, 1280][index], height: 700 });
    for (const [i, mood] of ["light", "golden", "dark"].entries()) {
      await note.fill("  Confirmed with evening team.  ");
      await page.getByLabel("Mood").selectOption(mood);
      await page.getByLabel("Palette").selectOption({ index: (index * 3 + i) % 6 });
      await page
        .getByRole("combobox", { name: "Expression", exact: true })
        .selectOption(expression);
      await page.getByRole("checkbox").setChecked(i !== 1);
      assert.equal(await flow.getAttribute("data-bless-expression"), expression);
      assert.equal(await flow.getAttribute("data-expression-motion"), i === 1 ? "off" : "on");
      await scan(mood, expression, "pending");
      await inspect.press("Enter");
      await dialog.waitFor();
      assert.equal(await dialog.getAttribute("data-bless-expression"), expression);
      assert(!(await dialog.innerText()).includes("Confirmed with evening team."));
      await scan(mood, expression, "reference");
      await page.keyboard.press("Escape");
      await focused(inspect);
      await inspect.click();
      await button("Return to note").click();
      await focused(note);
      assert.equal(await note.inputValue(), "  Confirmed with evening team.  ");
      await decide(mood, expression, "Approve 23 h", "approved", /Payroll still needs/);
      await note.fill("Confirmed with evening team.");
      await decide(mood, expression, "Return to Rina", "rejected", /revise and resubmit/);
    }
  }
  assert.deepEqual(errors, []);
  console.log("24 decisions, 48 axe and layout scans, notes, resets and focus returns passed");
} finally {
  await browser.close();
  await server.close();
}
async function decide(mood, expression, action, value, expected) {
  const target = button(action);
  const box = await target.boundingBox();
  assert(box.height >= 44 && box.width >= 44);
  await target.press("Enter");
  await focused(again);
  assert.match(await flow.getByRole("status").innerText(), expected);
  assert.equal(
    await flow.locator(".bless-approval__note").innerText(),
    "“Confirmed with evening team.”",
  );
  assert.equal(await flow.getByRole("button").count(), 0);
  await scan(mood, expression, value);
  await inspect.click();
  await dialog.waitFor();
  assert.equal(await dialog.locator("dd code").first().innerText(), value);
  await button("Return to review").click();
  await focused(again);
  await again.press("Enter");
  await focused(note);
  assert.equal(await note.inputValue(), "");
  assert.match(await flow.getByRole("status").innerText(), /pending/);
}
async function focused(locator) {
  await page.waitForFunction((el) => el === document.activeElement, await locator.elementHandle());
}
async function scan(...context) {
  const issues = await page.evaluate(async () => {
    const violations = (await window.axe.run()).violations.map((v) => [
      v.id,
      v.nodes[0].target,
      v.nodes[0].failureSummary,
    ]);
    if (document.documentElement.scrollWidth > innerWidth) violations.push("page overflow");
    const flow = document.querySelector(".review .bless-approval");
    const frame = getComputedStyle(flow);
    if (
      frame.boxShadow !== "none" ||
      frame.borderLeftWidth !== "0px" ||
      flow.querySelector(".bless-approval__box")
    )
      violations.push("Nested approval frame");
    if (
      flow.querySelectorAll("[role=status]").length !== 1 ||
      flow.querySelector(".bless-approval__decision, .bless-approval__state")
    )
      violations.push("Repeated decision");
    const field = flow.querySelector("textarea");
    if (field && !field.labels[0]?.innerText.trim())
      violations.push("Missing persistent note label");
    for (const el of document.querySelectorAll(".review, .api-note, .bless-approval")) {
      if (el.scrollWidth > el.clientWidth) violations.push(el.className + " overflow");
    }
    return violations;
  });
  if (issues.length) errors.push([...context, issues]);
}
