import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
const page = await browser.newPage({
  reducedMotion: "no-preference",
  viewport: { width: 1280, height: 900 },
});
const button = (name) => page.getByRole("button", { name, exact: true });
const toggle = button("Structure only");
const motion = page.getByRole("checkbox", { name: "Expression animation" });
const panels = page.locator(".panels");
const errors = [];
try {
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => errors.push(e.message));
  for (const route of ["chapter", "timesheet", "correction"]) {
    await page.goto(server.resolvedUrls.local[0] + "#" + route);
    await page.locator("." + (route === "chapter" ? "chapter" : "sheet")).waitFor();
    await page.addScriptTag({
      path: createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
    });
    await exercise(route);
  }
  assert.deepEqual(errors, []);
  console.log(
    "24 static block layouts passed with preserved drafts, actions and motion preferences",
  );
} finally {
  await browser.close();
  await server.close();
}

async function exercise(route) {
  const chapter = route === "chapter";
  const correction = route === "correction";
  const retry = button(chapter ? "Retry reply" : "Retry submission");
  const field = page.getByRole("textbox");
  if (chapter) await button("Apply and reply").click();
  else if (correction) await button("Save and submit").press("Enter");
  else await field.fill("Late handover confirmed");
  const status = panels.getByRole("status");
  const message = await status.innerText();
  await toggle.press("Enter");
  assert(await motion.isDisabled());
  assert(!(await motion.isChecked()));
  assert(!(await page.locator("main:visible .scene").isVisible()));
  assert.equal(
    await page.locator("main:visible").evaluate((el) => getComputedStyle(el).filter),
    "grayscale(1)",
  );
  for (const width of [260, 460]) {
    await page.getByRole("combobox", { name: "Panel width" }).selectOption(width + "px");
    for (const mode of ["continuity", "composition", "dialogue", "narration"]) {
      await page.locator(".expression").selectOption(mode);
      assert.equal(await status.innerText(), message);
      assert.equal(await panels.locator("[data-expression-motion=on]").count(), 0);
      if (chapter || correction) {
        assert.equal(await retry.getAttribute("aria-describedby"), await status.getAttribute("id"));
        if (correction)
          assert.deepEqual(await panels.locator(".submission dd").allInnerTexts(), ["1", "1"]);
        else
          assert.match(await panels.locator(".record").innerText(), /Edits 1 · Reply attempts 1/);
      } else assert.equal(await field.inputValue(), "Late handover confirmed");
      await scan(route, width, mode);
    }
  }
  if (chapter || correction) {
    await retry.press("Enter");
    assert.match(await status.innerText(), chapter ? /Maya received/ : /Bayu received/);
  } else {
    await button("Approve 23 h").press("Enter");
    assert.match(await status.innerText(), /approved 23 hours/);
  }
  const result = await status.innerText();
  await toggle.click();
  assert(await motion.isChecked());
  assert(await page.locator("main:visible .scene").isVisible());
  await motion.uncheck();
  await toggle.click();
  await toggle.click();
  assert(!(await motion.isChecked()));
  assert.equal(await status.innerText(), result);
}
async function scan(route, width, mode) {
  const problems = await panels.evaluate(
    async (el, { width, mode }) => {
      const problems = (await window.axe.run()).violations.map((v) => [
        v.id,
        v.nodes[0].target,
        v.nodes[0].failureSummary,
      ]);
      if (el.getAnimations({ subtree: true }).length) problems.push("motion");
      const [left, right] = el.children;
      const a = left.getBoundingClientRect(),
        b = right.getBoundingClientRect();
      if (
        a.width !== width ||
        b.width !== width ||
        left.scrollWidth > left.clientWidth ||
        right.scrollWidth > right.clientWidth
      )
        problems.push([a.width, b.width]);
      const summary = el.querySelector(".status,.bless-approval__summary");
      if (mode === "continuity" && getComputedStyle(summary).borderInlineStartWidth !== "4px")
        problems.push("missing status marker");
      if (
        mode === "composition" &&
        [left, right].some((n) => getComputedStyle(n).borderTopWidth !== "2px")
      )
        problems.push("missing frame");
      if (mode === "dialogue" && getComputedStyle(right).borderInlineStartWidth !== "4px")
        problems.push("missing response edge");
      if ((mode === "narration") !== b.top >= a.bottom) problems.push("reading order");
      return problems;
    },
    { width, mode },
  );
  if (problems.length) errors.push([route, width, mode, problems]);
}
