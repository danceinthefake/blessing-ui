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
  assert.match(await response.text(), /Where did the projects go/);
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
  await button("Block").click();
  const block = page.locator(".block-demo");
  const region = block.getByRole("region");
  const preview = block.getByRole("group");
  const attr = async (el) => el.getAttribute("data-bless-expression");
  const retry = button("Retry");
  await button("Error").click();
  await retry.focus();
  for (const name of expressions) {
    await choose(name);
    await focused(retry);
    assert.equal(await attr(preview), name);
    assert.equal(await attr(retry), name);
    assert.equal(await attr(button("Error")), name);
  }
  await page.selectOption("#section", { index: 3 });
  await page.selectOption("#component", { index: 2 });
  await page.selectOption("#override", { index: 2 });
  assert.equal(await attr(block), "composition");
  assert.equal(await attr(retry), "dialogue");
  assert.equal(await block.getAttribute("data-expression-motion"), "off");
  assert.equal(await retry.getAttribute("data-expression-motion"), "on");
  await retry.focus();
  await press("Enter");
  await focused(region);
  await choose("continuity");
  assert.equal(await attr(region.locator(".bless-skeleton").first()), "dialogue");
  await region.getByText("Fields Chronicle").waitFor();
  await focused(region);
  assert.equal(await attr(region.locator("li").first()), "dialogue");
  await button("Error").click();
  await retry.click();
  await button("Empty").click();
  await page.waitForTimeout(1050);
  assert(await region.getByText("No projects yet").isVisible());
  for (const control of ["#section", "#component", "#override"])
    await page.selectOption(control, { index: 0 });
  for (const state of ["Error", "Ready"]) {
    await button(state).click();
    for (const name of expressions) {
      await choose(name);
      for (const width of [260, 460, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        assert(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          [width, name, state].join(" "),
        );
        await axe();
      }
    }
  }
  assert.deepEqual(errors, []);
  console.log("Block inheritance, focus, retry interruption and 24 layout and axe cases passed");
} finally {
  await browser.close();
  await server.close();
}
