// Verify the VitePress shell and the Svelte components together after a direct visit and SPA navigation.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { checkHome } from "./home.mjs";
import { checkInstall } from "./install.mjs";
import { checkComponents } from "./components.mjs";
import { checkExcerpt } from "./excerpt.mjs";
import { checkStarter } from "./starter.mjs";
import { checkExpressions } from "./expressions.mjs";
import { checkSections } from "./sections.mjs";
import { checkSearch } from "./search.mjs";
import { checkCopy } from "./copy.mjs";
import { pageNoise, ready } from "./site.mjs";

const base = process.argv[2] ?? "http://localhost:4173";
const browser = await chromium.launch();
const errors = [];
try {
  await checkHome(browser, base);
  await checkInstall(browser, base);
  await checkComponents(browser, base);
  await checkExcerpt(browser, base);
  await checkStarter(browser, base);
  await checkExpressions(browser, base);
  await checkSections(browser, base);
  await checkSearch(browser, base);
  await checkCopy(browser, base);
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
    colorScheme: "dark",
  });
  page.on("pageerror", (error) => {
    if (!pageNoise(error.message)) errors.push(error.message);
  });
  page.on("console", (message) => {
    if (message.type() === "error" && /hydration/i.test(message.text()))
      errors.push(message.text());
  });
  await visit("/");
  const button = page.getByRole("link", { name: "Get started", exact: true });
  assert.equal(await button.evaluate((el) => getComputedStyle(el).display), "flex");
  assert.ok(
    (await button.evaluate((el) => el.getBoundingClientRect().height)) >= 32,
    "the homepage action needs a full pointer target",
  );
  const appearance = page.locator(".appearance-trigger");
  await appearance.click();
  const nav = page.locator("#appearance-panel .moods");
  const mood = nav.locator('[aria-pressed="true"]');
  assert.equal(await mood.innerText(), "Daylight");
  await nav.getByRole("button", { name: "System" }).click();
  for (const colorScheme of ["dark", "light"]) {
    await page.emulateMedia({ colorScheme });
    await page.waitForFunction(
      (dark) => document.documentElement.classList.contains("dark") === dark,
      colorScheme === "dark",
    );
    assert.equal(await mood.innerText(), "System");
  }
  for (const [label, theme] of [
    ["Golden hour", "golden"],
    ["Night", "dark"],
  ]) {
    await nav.getByRole("button", { name: label, exact: true }).click();
    await page.waitForFunction(
      (t) =>
        document.documentElement.dataset.theme === t &&
        document.documentElement.classList.contains("dark") === (t === "dark"),
      theme,
    );
    assert.equal(await mood.innerText(), label);
  }
  const palette = page.locator("#appearance-panel .palettes");
  await palette.getByRole("button", { name: "Utaha" }).click();
  await page.locator("#appearance-panel").getByRole("switch").click();
  await page.getByRole("button", { name: "Composition", exact: true }).click();
  await page.keyboard.press("Escape");
  await button.click();
  await page.waitForURL("**/guide/install");
  // VitePress changes the URL before it loads the page, so wait for the new title too.
  await page.locator("h1", { hasText: /^Install/ }).first().waitFor({ timeout: 15000 });
  await ready(page);
  assert.equal((await page.locator("h1").first().innerText()).split("\n")[0], "Install");
  await page.reload();
  await ready(page);
  assert.equal(await page.locator(".first-button button").getAttribute("data-bless-expression"), "composition");
  await appearance.click();
  assert.equal(await mood.innerText(), "Night");
  await appearance.click();
  assert.equal(await page.locator("html").getAttribute("data-motion"), "calm");
  assert.equal(await page.locator("html").getAttribute("data-palette"), "utaha");
  await visit("/components/control-chart");
  const chart = page.locator(".demo__preview").first();
  const readings = chart.getByRole("table", { name: "Control chart" });
  assert.equal(await readings.getByRole("row").count(), 15);
  assert.ok(
    await chart.evaluate((el) => el.scrollHeight === el.clientHeight),
    "the screen-reader table must not add a scrollbar to the chart",
  );
  await visit("/components/lollipop");
  const series = page.locator(".bless-lollipop__row").nth(1);
  assert.notEqual(
    await series.locator("line").evaluate((line) => getComputedStyle(line).stroke),
    "none",
  );
  await visit("/components/button");
  await page.locator(".button-lab select").last().selectOption("sm");
  const small = page.locator(".demo__preview .bless-button--sm").first();
  assert.ok(
    (await small.evaluate((el) => el.getBoundingClientRect().height)) >= 32,
    "the small button in the docs should use the library target size",
  );
  await page.locator(".demo__toggle").first().click();
  assert.match(await page.locator(".demo__code").first().innerText(), /import .*BlessButton/);
  await visit("/components/data-view");
  assert.equal(await page.locator(".demo__preview .bless-dataview__item:not(:empty)").count(), 4);
  await visit("/components/action-sheet");
  await page.getByRole("button", { name: "List sheet" }).click();
  await page.locator(".bless-actionsheet__cancel").click({ timeout: 4000 });
  await page.locator(".bless-actionsheet__cancel").waitFor({ state: "hidden", timeout: 4000 });
  await visit("/components/glossary");
  const glossary = page.locator(".demo__preview .bless-glossary");
  assert.equal(await glossary.count(), 3);
  await glossary.first().focus();
  await page.getByRole("tooltip").filter({ hasText: "Loudness Units" }).waitFor({ timeout: 4000 });
  await visit("/components/tabs");
  const tabs = page.locator(".demo__preview").first();
  const secondTab = tabs.getByRole("tab").nth(1);
  const panel = page.locator(`[id="${await secondTab.getAttribute("aria-controls")}"]`);
  assert.equal(await panel.count(), 1);
  assert.equal(await panel.isVisible(), false);
  await secondTab.click();
  assert.equal(await panel.isVisible(), true);
  assert.equal(await tabs.getByRole("tabpanel").count(), 1);
  await visit("/components/seat-picker");
  assert.equal(await page.locator(".bless-seats__map button").count(), 60);
  assert.equal(await page.locator(".bless-seats__gap").count(), 6);
  await visit("/components/cron-input");
  await page.getByRole("button", { name: "Every 15 minutes" }).click();
  assert.equal(await page.locator(".demo__preview code").innerText(), "*/15 * * * *");
  await visit("/components/questionnaire");
  assert.equal(await page.locator(".demo__preview pre").innerText(), "{}");
  await visit("/blocks/release");
  const frame = page.frameLocator(".block__frame");
  await frame.locator(".release__cover").first().waitFor();
  assert.equal(await frame.locator(".release__cover").count(), 4);
  await frame
    .locator('html[data-theme="dark"][data-palette="utaha"]')
    .waitFor({ state: "attached", timeout: 6000 });
  await appearance.click();
  await palette.getByRole("button", { name: "Megumi" }).click();
  await page.keyboard.press("Escape");
  await frame.locator("html:not([data-palette])").waitFor({ state: "attached", timeout: 6000 });
  await page.getByRole("button", { name: "Phone", exact: true }).click();
  await page.waitForFunction(() => document.querySelector(".block__frame").clientWidth <= 430);
  await page.getByRole("button", { name: "Show code", exact: true }).click();
  assert.match(await page.locator(".block__src").innerText(), /snippet item/);
  const response = await fetch(base + "/block-src/release.json");
  assert.equal(response.status, 200);
  const files = await response.json();
  assert.equal(await page.locator(".block__src code").textContent(), files["index.svelte"]);
  await visit("/blocks/site-full");
  await page.locator(".site-docs-link a").waitFor();
  assert.deepEqual(errors, []);
  console.log("Docs navigation, theme persistence, source panels, and block previews passed.");

  async function visit(path) {
    const res = await page.goto(base + path);
    assert.equal(res?.status(), 200, path);
    await ready(page);
  }
} finally {
  await browser.close();
}
