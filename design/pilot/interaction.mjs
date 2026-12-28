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
  page.setDefaultNavigationTimeout(30000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (["warning", "error"].includes(msg.type())) errors.push(msg.text());
  });
  const response = await page.goto(server.resolvedUrls.local[0]);
  assert.match(await response.text(), /The last train/);
  await page.waitForSelector("html[data-ready]");
  const card = page.locator("article:visible");
  const reply = card.locator(".reply");
  const primary = reply.locator(".primary");
  const alert = reply.locator(".bless-alert");
  const counts = page.locator("[data-counts]:visible");
  const totals = () => counts.evaluate((el) => el.innerText.replace(/\s+/g, " "));
  const stage = (value) => page.waitForSelector('article[data-stage="' + value + '"]:visible');
  const select = (name) => page.click('[data-choice="' + name + '"]');
  const reset = () => page.getByRole("button", { name: "Reset", exact: true }).click();
  const fault = (value) => page.locator(".simulation select:visible").selectOption(value);
  const open = () => page.click(".appearance");
  const close = () => page.click(".done");
  const axe = async () => {
    const violations = await page.evaluate(async () =>
      (await window.axe.run()).violations.map((v) => [
        v.id,
        v.nodes.map((n) => [n.target, n.failureSummary]),
      ]),
    );
    assert.deepEqual(violations, []);
  };
  await page.addScriptTag({
    path: createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
  });
  await axe();
  assert(await card.evaluate((el) => el.classList.contains("bless-card")));
  for (const el of [card, alert, primary]) {
    assert.equal(await el.getAttribute("data-bless-expression"), "continuity");
  }
  await primary.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Enter");
  await select("narration");
  await stage("failed");
  assert.equal(await totals(), "1 save 1 attempt");
  await page.click(".reference");
  await page.keyboard.press("Escape");
  assert(await page.locator(".reference").evaluate((e) => e === document.activeElement));
  await page.keyboard.press("Enter");
  await page.getByText("Back to example", { exact: true }).click();
  await stage("failed");
  assert(await primary.evaluate((e) => e === document.activeElement));
  assert.equal(await totals(), "1 save 1 attempt");
  await page.selectOption("#section", { index: 2 });
  await page.selectOption("#component", { index: 3 });
  assert.equal(await card.getAttribute("data-bless-expression"), "composition");
  assert.equal(await reply.getAttribute("data-bless-expression"), "dialogue");
  for (const el of [alert, primary]) {
    assert.equal(await el.getAttribute("data-bless-expression"), "dialogue");
  }
  await open();
  await page.selectOption("#mood", "dark");
  await page.selectOption("#palette", "eriri");
  await page.getByLabel("Artwork").uncheck();
  await page.keyboard.press("Escape");
  assert(await page.locator(".appearance").evaluate((e) => e === document.activeElement));
  await primary.hover();
  await axe();
  await primary.click();
  await stage("received");
  assert.equal(await totals(), "1 save 2 attempts");
  assert.match(await reply.innerText(), /revision 4/);
  assert(await primary.evaluate((e) => e === document.activeElement));
  await page.selectOption("#component", { index: 0 });
  assert.equal(await reply.getAttribute("data-bless-expression"), "composition");
  await page.selectOption("#section", { index: 0 });
  assert.equal(await reply.getAttribute("data-bless-expression"), "narration");
  await reset();
  await page.getByText("Decline and reply", { exact: true }).click();
  await stage("failed");
  await primary.click();
  await stage("received");
  assert.equal(await totals(), "0 saves 2 attempts");
  await page.getByRole("button", { name: "Payroll", exact: true }).click();
  await primary.click();
  await stage("failed");
  await primary.click();
  await stage("received");
  assert.match(await card.innerText(), /Awaiting manager approval/);
  assert.equal(await totals(), "1 save 2 attempts");
  await page.getByText("Chapter review", { exact: true }).click();
  assert.equal(await totals(), "0 saves 2 attempts");
  await reset();
  await fault("receipt");
  await primary.click();
  await stage("unknown");
  await primary.click();
  await stage("received");
  assert.equal(await totals(), "1 save 1 attempt 1 check");
  await reset();
  await fault("save");
  await primary.click();
  await stage("saveError");
  assert.equal(await totals(), "0 saves 0 attempts");
  await primary.click();
  await stage("received");
  assert.equal(await totals(), "1 save 1 attempt");
  await reset();
  console.log("SSR, hydration, keyboard, dialog, inheritance, decisions and recovery passed");
  await page.evaluate(() => {
    window.cues = [];
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (...args) {
      if (this.classList.contains("cue"))
        window.cues.push(this.closest(".reply").dataset.blessExpression);
      return animate.apply(this, args);
    };
  });
  const animations = {
    continuity: "bless-follow",
    composition: "bless-frame",
    dialogue: "bless-answer",
    narration: "bless-read",
  };
  const cueName = (el) => el.evaluate((node) => getComputedStyle(node, "::after").animationName);
  for (const name of expressions) {
    await select(name);
    assert.equal(await cueName(primary), "none");
    await page.keyboard.press("Tab");
    await primary.focus();
    for (const el of [card, alert, primary]) {
      assert.equal(await el.getAttribute("data-bless-expression"), name);
      assert.equal(await cueName(el), animations[name]);
      const duration = await el.evaluate(
        (node) => getComputedStyle(node, "::after").animationDuration,
      );
      assert.equal(duration, el === primary ? "0.14s" : "0.24s");
    }
    await reply.getByText("Later", { exact: true }).click();
    await primary.click();
  }
  assert.deepEqual(
    await page.evaluate(() => window.cues),
    expressions.flatMap((name) => [name, name]),
  );
  await page.selectOption("#override", { index: 2 });
  assert.equal(await primary.getAttribute("data-expression-motion"), "off");
  assert.equal(await card.getAttribute("data-expression-motion"), "on");
  await page.keyboard.press("Tab");
  await primary.focus();
  assert.equal(await cueName(primary), "none");
  assert.equal(await cueName(alert), "none");
  await reply.getByText("Later", { exact: true }).click();
  await primary.click();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.selectOption("#override", { index: 1 });
  for (const el of [card, alert, primary]) assert.equal(await cueName(el), "none");
  await primary.click();
  await reset();
  await page.waitForTimeout(500);
  await stage("review");
  assert.equal(await page.evaluate(() => window.cues.length), 8);
  console.log("All four motion cues, rapid reset and reduced motion passed");
  for (const lang of [0, 1]) {
    await open();
    await page.getByLabel("Scene language").selectOption({ index: lang });
    await close();
    for (const scenario of ["Payroll", "Chapter review"]) {
      await page.getByText(scenario, { exact: true }).click();
      await reset();
      for (const name of expressions) {
        await select(name);
        for (const width of [260, 460]) {
          await page.setViewportSize({ width, height: 900 });
          assert(
            await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
            [scenario, name, lang, width].join(" "),
          );
          assert(
            await reply
              .locator("button")
              .evaluateAll((nodes) => nodes.every((n) => n.scrollWidth <= n.clientWidth + 1)),
          );
        }
      }
    }
  }
  console.log("32 layout cases passed");
  await page.getByText("Payroll", { exact: true }).click();
  await axe();
  await page.getByText("Chapter review", { exact: true }).click();
  await page.setViewportSize({ width: 1280, height: 900 });
  await open();
  await page.getByLabel("Scene language").selectOption({ index: 0 });
  await close();
  for (const name of expressions) {
    await select(name);
    for (const mood of ["dark", "golden", "light"]) {
      await open();
      await page.selectOption("#mood", mood);
      for (const palette of ["megumi", "utaha", "izumi", "michiru", "eriri", "tomoya"]) {
        await page.selectOption("#palette", palette);
        await close();
        const root = await page.evaluate(() => document.documentElement.dataset);
        assert.equal(root.theme, mood);
        assert.equal(root.palette ?? "megumi", palette);
        assert.equal(await reply.getAttribute("data-bless-expression"), name);
        await axe();
        await page.setViewportSize({ width: 360, height: 900 });
        await page.getByText("Payroll", { exact: true }).click();
        await axe();
        await page.getByText("Chapter review", { exact: true }).click();
        await page.setViewportSize({ width: 1280, height: 900 });
        await open();
      }
      await close();
    }
  }
  assert.deepEqual(errors, []);
  console.log("72 desktop chapter and 72 mobile payroll screens passed axe");
} finally {
  await browser.close();
  await server.close();
}
