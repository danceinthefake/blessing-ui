import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { expressions } from "./expression.ts";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (["warning", "error"].includes(msg.type())) errors.push(msg.text());
  });
  const response = await page.goto(server.resolvedUrls.local[0]);
  assert.match(await response.text(), /The editor’s copy/);
  await page.waitForSelector("html[data-ready]");
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  const axe = async () =>
    assert.deepEqual(
      await page.evaluate(async () =>
        (await window.axe.run()).violations.map((v) => [
          v.id,
          v.nodes.map((n) => [n.target, n.failureSummary]),
        ]),
      ),
      [],
    );
  const button = (name) => page.getByRole("button", { name, exact: true });
  const press = (key) => page.keyboard.press(key);
  const focused = async (locator) => {
    await page.waitForFunction(
      (el) => el === document.activeElement,
      await locator.elementHandle(),
    );
  };
  const choose = (name) =>
    page.locator('[data-choice="' + name + '"]').evaluate((el) => el.click());
  await button("Handoff").click();
  const story = page.locator(".handoff");
  const menu = button("Choose editor");
  const preview = button("Preview copy");
  const history = button("Version history");
  const send = button("Send revision 4");
  const modal = story.locator(".bless-modal[open]");
  const first = story.getByRole("tab", { name: "Review copy" });
  await first.focus();
  await press("ArrowRight");
  await focused(story.getByRole("tab", { name: "Receipt" }));
  await press("Home");
  await focused(first);
  await menu.focus();
  await press("ArrowDown");
  await focused(page.getByRole("menuitem", { name: "Maya" }));
  await press("ArrowDown");
  const other = page.getByRole("menuitem", { name: "Rani" });
  for (const expression of expressions) {
    await choose(expression);
    await focused(other);
    assert.equal(
      await story.locator(".bless-dropdown").getAttribute("data-bless-expression"),
      expression,
    );
  }
  await press("Escape");
  await focused(menu);
  await press("Enter");
  await focused(page.getByRole("menuitem", { name: "Maya" }));
  await press("End");
  await press("Enter");
  await focused(menu);
  assert.match(await story.innerText(), /Recipient · Rani/);
  await button("What gets shared?").click();
  await story.locator(".bless-popover:popover-open").waitFor();
  await press("Escape");
  await focused(button("What gets shared?"));
  await history.focus();
  await story.getByRole("tooltip").waitFor();
  await press("Escape");
  await story.getByRole("tooltip").waitFor({ state: "hidden" });
  await focused(history);
  await press("Enter");
  await story.locator(".bless-sheet[open]").waitFor();
  await press("Escape");
  await focused(history);
  console.log("Tab order, menu selection, popover, tooltip and drawer passed");
  await page.selectOption("#section", { index: 2 });
  await page.selectOption("#component", { index: 3 });
  await page.selectOption("#override", { index: 2 });
  await preview.click();
  await modal.waitFor();
  const panel = modal.locator(".bless-modal__panel");
  assert.equal(await panel.getAttribute("data-bless-expression"), "dialogue");
  assert.equal(await panel.getAttribute("data-expression-motion"), "off");
  assert.equal(
    await panel.locator(".bless-button").getAttribute("data-bless-expression"),
    "composition",
  );
  assert.equal(await panel.evaluate((el) => getComputedStyle(el, "::after").animationName), "none");
  await axe();
  await press("Escape");
  await focused(preview);
  await page.selectOption("#section", { index: 0 });
  await page.selectOption("#component", { index: 0 });
  await page.selectOption("#override", { index: 0 });
  await preview.click();
  await modal.waitFor();
  await button("Back to review").focus();
  for (const expression of expressions) {
    await choose(expression);
    await focused(button("Back to review"));
    assert.equal(await panel.getAttribute("data-bless-expression"), expression);
    await axe();
  }
  await press("Escape");
  await focused(preview);
  await send.click();
  await focused(button("Cancel"));
  await press("Escape");
  await focused(send);
  assert.match(await story.getByRole("status").innerText(), /No copy/);
  await send.click();
  await focused(button("Cancel"));
  await button("Send copy").click();
  await modal.waitFor({ state: "hidden" });
  assert.match(await story.getByRole("status").innerText(), /Rani received revision 4/);
  await focused(story.getByRole("status"));
  assert(await send.isDisabled());
  console.log("Local overrides, focus return, cancel and receipt passed");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await preview.click();
  await modal.waitFor();
  assert.equal(await panel.evaluate((el) => getComputedStyle(el, "::after").animationName), "none");
  await press("Escape");
  await focused(preview);
  for (const lang of [0, 1]) {
    await page.click(".appearance");
    await page.getByLabel("Scene language").selectOption({ index: lang });
    await page.selectOption("#mood", lang ? "dark" : "light");
    await page.click(".done:visible");
    for (const expression of expressions) {
      await choose(expression);
      for (const width of [260, 460, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        assert(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          [width, lang, expression].join(" "),
        );
        await axe();
      }
    }
  }
  assert.deepEqual(errors, []);
  console.log("24 bilingual handoff layouts and axe cases passed");
} finally {
  await browser.close();
  await server.close();
}
