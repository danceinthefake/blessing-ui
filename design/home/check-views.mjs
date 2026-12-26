import assert from "node:assert/strict";
import { chromium } from "playwright";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
const base = server.resolvedUrls.local[0];
const page = await browser.newPage({ hasTouch: true, viewport: { width: 360, height: 800 } });
const button = (name) => page.getByRole("button", { name, exact: true });
const link = (name) => page.getByRole("link", { name, exact: true });
const select = (name) => page.getByRole("combobox", { name, exact: true });
const errors = [];

try {
  page.setDefaultTimeout(8000);
  page.on("pageerror", (error) => errors.push(error.message));
  await checkHomepage();
  await checkTouch();
  await checkCatalog();
  await checkComparison();
  await checkReview();
  await checkMotion();
  assert.deepEqual(errors, []);
  console.log("View settings, history, control widths, CSS isolation and private state passed");
} finally {
  await browser.close();
  await server.close();
}

async function checkHomepage() {
  await page.goto(base + "#b");
  await button("Timesheet").click();
  await select("Mood").selectOption("dark");
  await select("Palette").selectOption("Izumi");
  await button("Send for approval").click();
  await button("Retry delivery").waitFor();
  await page.reload();
  await button("Send for approval").waitFor();
  assert.equal(await button("Timesheet").getAttribute("aria-pressed"), "true");
  assert.equal(await select("Mood").inputValue(), "dark");
  assert.equal(await select("Palette").inputValue(), "Izumi");

  // Live studio has a dark background even in Daylight. Its rules must end at the homepage.
  await page.goto(base + "#c");
  await link("Playground").click();
  await page.locator('[href="#surfaces"]').click();
  await select("Shadow").selectOption("soft");
  await select("Panel limit").selectOption("260");
  await select("Corner radius").selectOption("32");
  await select("Table overflow").selectOption("below");
  for (const mood of ["light", "dark", "golden"]) {
    await select("Mood").selectOption(mood);
    const inherited = await select("Shadow").evaluate((element) => {
      const style = getComputedStyle(element);
      return (
        style.color === getComputedStyle(document.body).color &&
        style.backgroundColor === "rgba(0, 0, 0, 0)"
      );
    });
    assert(inherited, mood);
  }
  await page.reload();
  assert.deepEqual(await values(".surface-controls select"), ["32", "soft", "260", "below"]);
}

async function checkTouch() {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto(base + "#excerpt");
  await button("Expand full").waitFor();
  const targets = page.locator("header nav a, .bless-excerpt__footer button");
  assert.equal(await targets.count(), 7);
  for (const target of await targets.all()) {
    const box = await target.boundingBox();
    assert(
      box.width >= 44 && box.height >= 44 && box.x >= 0 && box.x + box.width <= 320,
      await target.innerText(),
    );
  }
}

async function checkCatalog() {
  await page.goto(base + "#explore");
  await button("Approve hours").click();
  await page.reload();
  await button("Explore Timesheet").waitFor();
  await link("Blocks").click();
  await button("Next →").click();
  await page.reload();
  await page.getByText("2 / 8", { exact: true }).waitFor();
  await select("Filter by group").selectOption("Work");
  await page.getByRole("searchbox").fill("timesheet");
  await page.reload();
  assert.equal(await select("Filter by group").inputValue(), "Work");
  assert.equal(await page.getByRole("searchbox").inputValue(), "timesheet");
  await link("Components").click();
  await page.getByRole("searchbox", { name: "Search Components" }).waitFor();
  assert.equal(await page.getByRole("searchbox").inputValue(), "");
  await page.goBack();
  await page.getByRole("searchbox", { name: "Search Blocks" }).waitFor();
  assert.equal(await page.getByRole("searchbox").inputValue(), "timesheet");
  await button("Reset").click();
  assert.equal(page.url(), base + "#blocks");
}

async function checkComparison() {
  await page.goto(base + "#reconcile");
  await select("Example language").selectOption("id");
  await select("Panel limit").selectOption("560");
  await page.getByRole("checkbox").first().check();
  await page.reload();
  assert.deepEqual(await values(".review-tools select"), ["id", "560"]);
  assert.equal(await page.getByRole("checkbox", { checked: true }).count(), 0);
  for (const width of [320, 360, 600, 601, 800, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    for (const language of ["en", "id"]) {
      await select("Example language").selectOption(language);
      for (const limit of ["260", "360", "560"]) {
        await select("Panel limit").selectOption(limit);
        const fits = await page.locator(".review-tools select").evaluateAll((controls) => {
          const ctx = document.createElement("canvas").getContext("2d");
          return (
            document.documentElement.scrollWidth <= innerWidth &&
            controls.every((control) => {
              const css = getComputedStyle(control);
              ctx.font = css.font;
              const label = ctx.measureText(control.selectedOptions[0].text).width;
              const padding = parseFloat(css.paddingLeft) + parseFloat(css.paddingRight);
              return control.clientHeight >= 42 && control.clientWidth >= label + padding + 16;
            })
          );
        });
        assert(fits, [width, language, limit].join(" "));
      }
    }
  }
  await page.locator('[href="#surfaces"]').click();
  await select("Shadow").waitFor();
  assert.equal(new URL(page.url()).search, "");
}

async function checkReview() {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(base + "#timesheet");
  const toolbar = page.locator(".toolbar");
  await toolbar.waitFor();
  await page.evaluate(() => document.fonts.ready);
  const top = (await toolbar.boundingBox()).y;
  await select("Block language").selectOption("id");
  assert.equal((await toolbar.boundingBox()).y, top);
  await select("Panel width").selectOption("260px");
  await page.getByRole("checkbox", { name: "Expression animation" }).uncheck();
  await page.getByRole("textbox").fill("private review");
  await button("Structure only").click();
  assert(!decodeURIComponent(page.url()).includes("private"));
  await page.reload();
  assert.equal(await select("Block language").inputValue(), "id");
  assert.equal(await select("Panel width").inputValue(), "260px");
  assert.equal(await button("Structure only").getAttribute("aria-pressed"), "true");
  await button("Structure only").click();
  assert(!(await page.getByRole("checkbox", { name: "Expression animation" }).isChecked()));
  assert.equal(await page.getByRole("textbox").inputValue(), "");
}

async function checkMotion() {
  await page.goto(base + "?passage=handover#playground");
  await page.locator('[href="#motion"]').click();
  await page.getByLabel("Slow preview").check();
  await button("Mark as read").click();
  await page.reload();
  await button("Mark as read").waitFor();
  assert(await page.getByLabel("Slow preview").isChecked());
  assert.equal(await page.locator(".controls-row strong").innerText(), "Friday handover");
}

async function values(selector) {
  const controls = page.locator(selector);
  await controls.first().waitFor();
  return controls.evaluateAll((nodes) => nodes.map((node) => node.value));
}
