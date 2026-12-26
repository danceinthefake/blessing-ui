import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { contrastRatio } from "../../packages/core/src/utils/contrast.ts";
import { expressions } from "./expression.ts";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(4500);
  page.setDefaultNavigationTimeout(30000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const response = await page.goto(server.resolvedUrls.local[0]);
  assert.match(await response.text(), /Correct the hours/);
  await page.waitForSelector("html[data-ready]");
  await page.getByRole("button", { name: "Correction", exact: true }).click();
  const form = page.locator(".correction form");
  const hours = form.locator("input[name=hours]");
  const reviewed = form.locator("[name=reviewed]");
  const note = form.locator("textarea");
  const submit = form.locator("button[type=submit]");
  const preview = page.locator(".correction .bless-alert");
  const back = async (target) => {
    await page.getByRole("button", { name: "Pilot API reference" }).click();
    await page.getByRole("button", { name: "Back to example" }).click();
    assert(await target.evaluate((el) => el.matches(":focus")));
  };
  const choose = async (name) =>
    page.locator('[data-choice="' + name + '"]').evaluate((el) => el.click());
  await hours.evaluate((el) => {
    el.addEventListener(
      "focus",
      () => {
        el.dataset.atFocus = el
          .getAttribute("aria-describedby")
          ?.split(" ")
          .map((id) => document.getElementById(id)?.textContent)
          .join(" ");
      },
      { once: true },
    );
  });
  await submit.press("Enter");
  assert.match(await hours.getAttribute("data-at-focus"), /9 hours.*25.*1 to 24/);
  await back(hours);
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
  const cue = () =>
    form.evaluate((el) =>
      [...el.querySelectorAll(":focus-within"), el]
        .map((node) => getComputedStyle(node, "::after").animationName)
        .filter((name) => name !== "none"),
    );
  const cues = {
    continuity: "bless-follow",
    composition: "bless-frame",
    dialogue: "bless-answer",
    narration: "bless-read",
  };
  for (const expression of expressions) {
    await choose(expression);
    assert.deepEqual(await hours.evaluate(snapshot), before);
    assert.deepEqual(await cue(), [cues[expression]]);
    await checkTargets(form, 32);
    await checkInvalidContrast(hours, expression);
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.deepEqual(await cue(), []);
    await page.emulateMedia({ reducedMotion: "no-preference" });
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
  console.log("72 invalid form contrast combinations passed");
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
  await hours.focus();
  assert.deepEqual(await cue(), []);
  for (const value of ["", "0", "9.5", "25"]) {
    await hours.fill(value);
    await submit.click();
    assert.equal(await preview.count(), 0);
    assert.equal((await hours.evaluate(snapshot)).invalid, "true");
  }
  await hours.fill("9");
  for (const name of ["reason", "reviewed", "recipient", "note", "include", ""]) {
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement.name), name);
  }
  assert(await submit.evaluate((el) => el.matches(":focus")));
  await submit.click();
  assert.equal(await page.evaluate(() => document.activeElement.name), "reviewed");
  await back(reviewed);
  assert.match(
    (await reviewed.evaluate(snapshot)).messages.join(" "),
    /Check the hours against the shift, then tick the box\./,
  );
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
  assert(await preview.evaluate((el) => el.matches(":focus")));
  await back(preview);
  assert.match(await preview.innerText(), /from 25 to 9/);
  assert.deepEqual(await preview.locator("dd").allInnerTexts(), [
    "Duplicate entry",
    "Payroll team",
    "Note stays private.",
  ]);
  await page.keyboard.press("Shift+Tab");
  assert(await submit.evaluate((el) => el.matches(":focus")));
  assert.doesNotMatch(await preview.innerText(), /Private detail/);
  await form.locator(".bless-switch").click();
  assert.equal(await preview.count(), 0);
  await submit.click();
  assert.match(await preview.innerText(), /Private detail/);
  for (const expression of expressions) {
    await choose(expression);
    assert.match(await preview.innerText(), /Private detail/);
    await hours.fill("8");
    assert.equal(await preview.count(), 0);
    assert.equal(await reviewed.isChecked(), false);
    assert.equal(await note.inputValue(), "Private detail");
    await submit.click();
    assert(await reviewed.evaluate((el) => el.matches(":focus")));
    await hours.fill("9");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Space");
    await submit.click();
    assert.match(await preview.innerText(), /Payroll team/);
  }
  await note.fill(" ");
  assert.equal(await preview.count(), 0);
  assert(await reviewed.isChecked());
  await submit.click();
  assert.match(await preview.innerText(), /No note added/);
  await form.locator("select").selectOption("total");
  assert.equal(await preview.count(), 0);
  await submit.click();
  await form.locator("input[value=payroll]").focus();
  await page.keyboard.press("ArrowLeft");
  assert.equal(await preview.count(), 0);
  await note.fill("x".repeat(180));
  await submit.click();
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
  await hours.fill("0");
  await submit.click();
  assert.match((await hours.evaluate(snapshot)).messages.join(" "), /1 sampai 24/);
  assert.deepEqual(errors, []);
  console.log("24 form layout and axe cases passed");
  const touch = await browser.newPage({ hasTouch: true, viewport: { width: 360, height: 800 } });
  await touch.goto(server.resolvedUrls.local[0]);
  await touch.waitForSelector("html[data-ready]");
  await touch.getByRole("button", { name: "Correction", exact: true }).tap();
  for (const name of expressions) {
    await touch.locator('[data-choice="' + name + '"]').tap();
    await checkTargets(touch.locator(".correction form"), 44);
  }
  const touchHours = touch.locator(".correction input[name=hours]");
  await touchHours.focus();
  await touch.keyboard.press("Tab");
  assert.match((await touchHours.evaluate(snapshot)).messages.join(" "), /1 to 24/);
  console.log("All four focus cues, reduced motion and pointer and touch targets passed");
} finally {
  await browser.close();
  await server.close();
}

async function checkTargets(form, minimum) {
  const controls = await form
    .locator("input[name=hours],select,textarea,.bless-radio,.bless-switch,.bless-checkbox,button")
    .evaluateAll((nodes) => nodes.map((el) => [el.className, el.offsetWidth, el.offsetHeight]));
  assert.equal(controls.length, 8);
  for (const [name, width, height] of controls) {
    assert(
      width >= minimum && height >= minimum,
      name + " " + width + "x" + height + " below " + minimum,
    );
  }
}

// Composite each translucent tint over the actual card before measuring contrast.
async function checkInvalidContrast(hours, expression) {
  const samples = await hours.evaluate((input) => {
    const root = document.documentElement;
    const { theme, palette } = root.dataset;
    const card = input.closest("article");
    const style = (selector, pseudo) => getComputedStyle(card.querySelector(selector), pseudo);
    const brush = document.createElement("canvas").getContext("2d");
    const paint = (...layers) => {
      brush.clearRect(0, 0, 1, 1);
      for (const layer of layers) {
        brush.fillStyle = layer;
        brush.fillRect(0, 0, 1, 1);
      }
      return (
        "#" +
        Array.from(brush.getImageData(0, 0, 1, 1).data.slice(0, 3), (value) =>
          value.toString(16).padStart(2, "0"),
        ).join("")
      );
    };
    const samples = [];
    const field = getComputedStyle(input.parentElement);
    if (
      !input.matches(":focus-visible") ||
      field.outlineStyle === "none" ||
      parseFloat(field.outlineWidth) < 2
    ) {
      throw new Error("Hours needs a visible keyboard outline");
    }
    const freeze = document.createElement("style");
    freeze.textContent = ".correction * { transition: none !important }";
    document.head.append(freeze);
    for (const mood of ["dark", "golden", "light"]) {
      root.dataset.theme = mood;
      for (const color of ["megumi", "utaha", "izumi", "michiru", "eriri", "tomoya"]) {
        if (color === "megumi") delete root.dataset.palette;
        else root.dataset.palette = color;
        const surface = paint(getComputedStyle(card).backgroundColor);
        const tint = paint(surface, field.backgroundColor);
        const track = style(".bless-switch__track");
        const dot = style(".bless-radio__dot");
        const button = style("button");
        const add = (name, ink, bg, minimum = 3) =>
          samples.push({ name, mood, color, fg: paint(bg, ink), bg, minimum });
        for (const selector of [
          ".bless-field__label",
          ".bless-field__error",
          ".bless-field__description",
          ".bless-textarea__counter",
          ".actions > span",
        ]) {
          add(selector, style(selector).color, surface, 4.5);
        }
        add("hours", getComputedStyle(input).color, tint, 4.5);
        add(
          "reason",
          style(".bless-select__control").color,
          paint(surface, style(".bless-select__field").backgroundColor),
          4.5,
        );
        add(
          "recipient",
          style(".bless-radio").color,
          paint(surface, style(".bless-radio").backgroundColor),
          4.5,
        );
        add("preview button", button.color, paint(surface, button.backgroundColor), 4.5);
        add("focus", field.outlineColor, surface);
        add("invalid edge", field.borderBottomColor, tint);
        add(
          "select edge",
          style(".bless-select__field").borderBottomColor,
          paint(surface, style(".bless-select__field").backgroundColor),
        );
        add("track", track.borderColor, paint(surface, style(".bless-switch").backgroundColor));
        add(
          "thumb",
          style(".bless-switch__thumb").backgroundColor,
          paint(surface, track.backgroundColor),
        );
        add(
          "radio dot",
          style(".bless-radio__dot", "::after").backgroundColor,
          paint(surface, dot.backgroundColor),
        );
      }
    }
    if (theme === undefined) delete root.dataset.theme;
    else root.dataset.theme = theme;
    if (palette === undefined) delete root.dataset.palette;
    else root.dataset.palette = palette;
    freeze.remove();
    return samples;
  });
  for (const { name, mood, color, fg, bg, minimum } of samples) {
    const ratio = contrastRatio(fg, bg);
    assert(ratio >= minimum, [expression, mood, color, name, fg, bg, ratio].join(" "));
  }
}
