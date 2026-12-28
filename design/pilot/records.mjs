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
  const all = table.getByRole("checkbox", { name: "Select all dates" });
  const comparison = page.locator(".records .comparison");
  const status = page.locator(".records").getByRole("status");
  assert.equal(await status.textContent(), "");
  const sort = header.locator("button");
  const back = async (target) => {
    await button("Pilot API reference").click();
    await button("Back to example").click();
    await focused(target);
  };
  const cue = () => chart.evaluate((el) => getComputedStyle(el, "::after").animationName);
  await back(sort);
  const columnPositions = () =>
    table.locator("thead th").evaluateAll((cells) => cells.map((cell) => cell.offsetLeft));
  const originalPositions = await columnPositions();
  assert.match(await comparison.innerText(), /Select dates/);
  assert.equal(await comparison.getByRole("list").count(), 0);
  await press("Enter");
  assert.equal(await header.getAttribute("aria-sort"), "ascending");
  assert.deepEqual(await table.locator("tbody th").allTextContents(), ["18", "16", "17"]);
  const plan = table.locator('th[data-key="plan"] button');
  await plan.press("Enter");
  await back(plan);
  await sort.press("Enter");
  await press("Enter");
  assert.deepEqual(await columnPositions(), originalPositions);
  await day.focus();
  await press("Space");
  await back(day);
  assert(await all.evaluate((el) => el.indeterminate));
  const cues = ["bless-follow", "bless-frame", "bless-answer", "bless-read"];
  for (const [i, name] of expressions.entries()) {
    await choose(name);
    await focused(day);
    assert(await day.isChecked());
    assert.equal(await header.getAttribute("aria-sort"), "descending");
    assert.deepEqual(await table.locator("tbody th").allTextContents(), ["17", "16", "18"]);
    assert.deepEqual(await chart.locator("tbody th").allTextContents(), ["16", "17", "18"]);
    assert.deepEqual(await chart.locator("tbody td").allTextContents(), ["8 h", "9 h", "6 h"]);
    assert.match(
      await comparison.innerText(),
      /1 day selected[\s\S]*\+1 h[\s\S]*9 h logged against 8 h planned/,
    );
    assert.match(await comparison.innerText(), /17 May[\s\S]*Rina before approval/);
    await checkTargets(table, 32);
    await all.press("Space");
    assert(await all.isChecked());
    assert.match(
      await comparison.innerText(),
      /3 days selected[\s\S]*23 h logged against 22 h planned/,
    );
    assert.deepEqual(
      await comparison
        .locator(".bless-list-item__meta")
        .allInnerTexts()
        .then((labels) => labels.map((label) => label.trim())),
      ["17 May", "16 and 18 May"],
    );
    await day.press("Space");
    assert.match(
      await comparison.innerText(),
      /2 days selected[\s\S]*0 h[\s\S]*14 h logged against 14 h planned/,
    );
    assert.doesNotMatch(await comparison.innerText(), /Rina/);
    await all.press("Space");
    await all.press("Space");
    assert.match(await comparison.innerText(), /Select dates/);
    await status.filter({ hasText: "Select dates" }).waitFor({ state: "attached" });
    assert.equal(await status.textContent(), (await comparison.innerText()).trim());
    assert(!(await all.evaluate((el) => el.checked || el.indeterminate)));
    await day.press("Space");
    await sort.press("Enter");
    assert(await day.isChecked());
    assert.equal(await table.locator("tbody tr").last().getAttribute("aria-selected"), "true");
    await sort.press("Enter");
    await day.focus();
    assert(
      await chart
        .locator(".bless-plot__mark")
        .evaluateAll(
          (marks) =>
            marks.length === 3 &&
            marks.every((mark) => getComputedStyle(mark).animationName === "none"),
        ),
    );
    assert.equal(await cue(), cues[i]);
  }
  const bar = chart.locator(".bless-plot__mark").nth(1);
  await bar.hover();
  assert.equal(await bar.evaluate((el) => getComputedStyle(el).opacity), "1");
  await page.emulateMedia({ forcedColors: "active" });
  await page.waitForFunction(() => matchMedia("(forced-colors: active)").matches);
  for (const [scope, selector, paint] of [
    ["thead", ".bless-checkbox__mixed", "backgroundColor"],
    ["tr[aria-selected=true]", ".bless-checkbox__check", "stroke"],
  ]) {
    const box = table.locator(scope + " .bless-checkbox__box");
    assert(
      await box.evaluate(
        (el, [selector, paint]) =>
          getComputedStyle(el.querySelector(selector))[paint] !==
          getComputedStyle(el).backgroundColor,
        [selector, paint],
      ),
    );
  }
  await page.emulateMedia({ forcedColors: "none" });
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
        assert.match(await comparison.innerText(), lang ? /17 Mei[\s\S]*Rina/ : /17 May[\s\S]*Rina/);
        assert.equal(await header.getAttribute("aria-sort"), "descending");
        await axe();
      }
    }
  }
  const touch = await browser.newPage({ hasTouch: true, viewport: { width: 260, height: 850 } });
  touch.setDefaultTimeout(4000);
  touch.on("pageerror", (error) => errors.push(error.message));
  await touch.goto(server.resolvedUrls.local[0]);
  await touch.waitForSelector("html[data-ready]");
  await touch.getByRole("button", { name: "Records", exact: true }).tap();
  const grid = touch.locator(".records .bless-datatable");
  for (const name of expressions) {
    await touch.locator('[data-choice="' + name + '"]').tap();
    await checkTargets(grid, 44);
    await grid.locator('th[data-key="actual"] button').tap();
    await grid.locator('th[data-key="day"] button').tap();
    assert.deepEqual(await grid.locator("tbody th").allTextContents(), ["16", "17", "18"]);
    await grid.locator("thead label").tap();
    assert.equal(await grid.locator("tr[aria-selected=true]").count(), 3);
    await grid.locator("tbody label").nth(1).tap();
    assert.match(await touch.locator(".records .comparison").innerText(), /14 h logged/);
    await grid.locator("thead label").tap();
    await grid.locator("thead label").tap();
    assert.equal(await grid.locator("tr[aria-selected=true]").count(), 0);
  }
  await touch.close();
  assert.deepEqual(errors, []);
  console.log(
    "24 bilingual record layouts and axe cases, keyboard, forced colors and four touch selections passed",
  );
} finally {
  await browser.close();
  await server.close();
}

async function checkTargets(table, min) {
  const targets = await table
    .locator("button, label")
    .evaluateAll((els) => els.map((el) => [el.offsetWidth, el.offsetHeight]));
  assert.equal(targets.length, 7);
  for (const [w, h] of targets) assert(w >= min && h >= min, `Expected ${min}px, got ${w} × ${h}`);
}
