import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { expressions } from "./expression.ts";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(4500);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const response = await page.goto(server.resolvedUrls.local[0]);
  assert.match(await response.text(), /Correct the hours/);
  await page.waitForSelector("html[data-ready]");
  await page.getByRole("button", { name: "Correction", exact: true }).click();
  const form = page.locator(".correction form");
  const hours = form.locator("input[name=hours]");
  const note = form.locator("textarea");
  const submit = form.locator("button[type=submit]");
  const preview = page.locator(".correction .bless-alert");
  const choose = async (name) =>
    page.locator('[data-choice="' + name + '"]').evaluate((el) => el.click());
  await submit.click();
  await hours.evaluate((el) => el.setSelectionRange(1, 2));
  const snapshot = (el) => ({
    focused: el === document.activeElement,
    value: el.value,
    start: el.selectionStart,
    end: el.selectionEnd,
    label: el.labels[0].textContent.trim(),
    id: el.id,
    invalid: el.getAttribute("aria-invalid"),
    messages: el
      .getAttribute("aria-describedby")
      .split(" ")
      .map((id) => document.getElementById(id).textContent),
  });
  const before = await hours.evaluate(snapshot);
  assert(before.focused && before.invalid === "true");
  assert.match(before.label, /Hours worked/);
  assert.match(before.messages.join(" "), /1 to 24/);
  const roots = [
    "form",
    "field",
    "input",
    "textarea",
    "select",
    "radio-group",
    "radio",
    "checkbox",
    "switch",
  ];
  for (const expression of expressions) {
    await choose(expression);
    assert.deepEqual(await hours.evaluate(snapshot), before);
    for (const name of roots) {
      assert.equal(
        await page
          .locator(".correction .bless-" + name)
          .first()
          .getAttribute("data-bless-expression"),
        expression,
      );
    }
  }
  assert.equal(await form.locator("[expression],[expressionmotion]").count(), 0);
  await page.selectOption("#section", { index: 2 });
  await page.selectOption("#component", { index: 3 });
  await page.selectOption("#override", { index: 2 });
  assert.equal(await form.getAttribute("data-bless-expression"), "composition");
  assert.equal(
    await form.locator(".bless-input").getAttribute("data-bless-expression"),
    "dialogue",
  );
  assert.equal(await form.locator(".bless-input").getAttribute("data-expression-motion"), "off");
  await hours.fill("9");
  await submit.click();
  assert.equal(await page.evaluate(() => document.activeElement.name), "reviewed");
  await page.keyboard.press("Space");
  await form.locator("select").selectOption("duplicate");
  await form.locator("input[value=manager]").focus();
  await page.keyboard.press("ArrowRight");
  await note.fill("Private detail");
  await note.evaluate((el) => el.setSelectionRange(1, 5));
  await page.locator("#section").evaluate((el) => {
    el.selectedIndex = 0;
    el.dispatchEvent(new Event("change"));
  });
  assert.deepEqual(
    await note.evaluate((el) => [
      el === document.activeElement,
      el.selectionStart,
      el.selectionEnd,
    ]),
    [true, 1, 5],
  );
  await submit.click();
  assert.match(await preview.innerText(), /9 · Duplicate entry · Payroll team/);
  assert.doesNotMatch(await preview.innerText(), /Private detail/);
  await form.locator(".bless-switch").click();
  assert.equal(await preview.count(), 0);
  await submit.click();
  assert.match(await preview.innerText(), /Private detail/);
  console.log(
    "Invalid submission, focus, selection, independent scopes, keyboard choices and private preview passed",
  );
  await page.selectOption("#component", { index: 0 });
  await page.selectOption("#override", { index: 0 });
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  for (const language of [0, 1]) {
    await page.click(".appearance");
    await page.getByLabel("Scene language").selectOption({ index: language });
    await page.selectOption("#mood", language ? "dark" : "light");
    await page.click(".done:visible");
    for (const name of expressions) {
      await choose(name);
      for (const width of [260, 460, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        assert(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          [width, name, language].join(" "),
        );
        const issues = await page.evaluate(async () =>
          (await window.axe.run()).violations.map((v) => [
            v.id,
            v.nodes.map((n) => n.failureSummary),
          ]),
        );
        assert.deepEqual(issues, []);
      }
    }
  }
  assert.deepEqual(errors, []);
  console.log("24 form layout and axe cases passed");
} finally {
  await browser.close();
  await server.close();
}
