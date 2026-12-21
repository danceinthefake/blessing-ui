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
  assert.match(await response.text(), /One extra hour/);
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
  await button("Records").click();
  const table = page.locator(".records .bless-datatable");
  const chart = page.locator(".records .bless-barchart");
  const header = table.locator('th[data-key="actual"]');
  const day = page.getByRole("checkbox", { name: "Select 17 May" });
  const cue = () => chart.evaluate((el) => getComputedStyle(el, "::after").animationName);
  await header.locator("button").focus();
  await press("Enter");
  await press("Enter");
  await day.focus();
  await press("Space");
  const cues = ["bless-follow", "bless-frame", "bless-answer", "bless-read"];
  for (const [i, name] of expressions.entries()) {
    await choose(name);
    await focused(day);
    assert(await day.isChecked());
    assert.equal(await header.getAttribute("aria-sort"), "descending");
    assert.deepEqual(await table.locator("tbody th").allTextContents(), ["17", "16", "18"]);
    assert.deepEqual(await chart.locator("tbody th").allTextContents(), ["16", "17", "18"]);
    assert.deepEqual(await chart.locator("tbody td").allTextContents(), ["8 h", "9 h", "6 h"]);
    assert.match(await page.locator(".records [role=status]").innerText(), /\+1 h/);
    assert.equal(await cue(), cues[i]);
  }
  await page.selectOption("#section", { index: 2 });
  await page.selectOption("#component", { index: 3 });
  await page.selectOption("#override", { index: 2 });
  assert.equal(await chart.getAttribute("data-bless-expression"), "dialogue");
  assert.equal(await table.getAttribute("data-bless-expression"), "composition");
  assert.equal(await cue(), "none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.selectOption("#override", { index: 1 });
  assert.equal(await cue(), "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const control of ["#section", "#component", "#override"])
    await page.selectOption(control, { index: 0 });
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
        assert.equal(await chart.locator("tbody td").nth(1).textContent(), lang ? "9 jam" : "9 h");
        assert.equal(await table.locator("tr[aria-selected=true] th").textContent(), "17");
        assert(
          await table
            .locator(".bless-datatable__scroll")
            .evaluate((el) => el.scrollWidth <= el.clientWidth),
          [width, lang, expression].join(" "),
        );
        await axe();
      }
    }
  }
  assert.deepEqual(errors, []);
  console.log("24 bilingual record layouts and axe cases passed");
} finally {
  await browser.close();
  await server.close();
}
