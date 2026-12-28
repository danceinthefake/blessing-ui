import assert from "node:assert/strict";
import { chromium } from "playwright";
import { start } from "./serve.mjs";
import { moods } from "./moods.ts";
import { expressions, heights, palettes, readExample, writeExample } from "./settings.ts";

const total = checkSettings();
const server = await start();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 320, height: 800 } });
const base = server.resolvedUrls.local[0];
const button = (name) => page.getByRole("button", { name, exact: true });

try {
  page.setDefaultTimeout(6000);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: undefined });
  });
  for (const mode of expressions) await checkManualCopy(mode);
  await page.goto(
    base +
      "?height=-1&reading=unknown&passage=no&open=x&motion=0&palette=x&mood=x&reader=x#project",
  );
  await page.locator(".project").waitFor();
  assert.equal(page.url(), base + "#project");
  assert.equal(await page.locator(".paper h2").innerText(), "The last train");
  assert.deepEqual(await page.locator(".paper dd").allTextContents(), [
    "Daylight",
    "Megumi",
    "continuity",
    "On",
    "9rem",
    "Collapsed",
    "Enabled",
  ]);
  console.log(
    total +
      " settings round trips, four manual link copies, return to guide and malformed link passed",
  );
} finally {
  await browser.close();
  await server.close();
}

async function checkManualCopy(mode) {
  const query =
    "?expression=dialogue&note=omit&passage=handover&motion=false&reader=false&height=11rem&reading=" +
    mode;
  await page.goto(base + query + "#project");
  await button("Copy example link").press("Enter");
  const field = page.getByLabel("Local example link");
  const link = new URL(await field.inputValue());
  assert.equal(link.searchParams.has("note"), false);
  assert.equal(link.searchParams.has("expression"), false);
  assert.equal(link.searchParams.get("reading") ?? "continuity", mode);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.getByLabel("Mood").selectOption("dark");
  assert.equal(await field.count(), 0);
  await page.goto(link.href);
  await page.getByRole("link", { name: "Edit in playground" }).click();
  const original = await page.locator(".output code").textContent();
  await page.getByRole("link", { name: "Excerpt guide" }).click();
  const excerpt = page.locator(".bless-excerpt");
  assert.equal(await excerpt.getAttribute("data-bless-expression"), mode);
  assert.equal(await excerpt.getAttribute("data-expression-motion"), "off");
  assert.equal(await button("Open reader").count(), 0);
  assert.match(
    await page.locator(".source code").textContent(),
    /maxHeight="11rem"\s+reader=\{false\}/,
  );
  await page.getByRole("link", { name: "Customize in playground" }).click();
  assert.equal(await page.locator(".output code").textContent(), original);
  await button("Reset settings").click();
  assert.equal(page.url(), base + "?passage=handover#playground");
  await page.getByRole("link", { name: "Blocks", exact: true }).click();
  await page.locator(".catalog").waitFor();
  assert.equal(page.url(), base + "#blocks");
}

function checkSettings() {
  const options = {
    topic: [0, 1],
    open: [true, false],
    expression: expressions,
    mood: Object.keys(moods),
    palette: palettes,
    height: heights,
    reader: [true, false],
    motion: [true, false],
  };
  let cases = [{}];
  for (const [key, choices] of Object.entries(options)) {
    cases = cases.flatMap((settings) => choices.map((value) => ({ ...settings, [key]: value })));
  }
  const params = new URLSearchParams("expression=dialogue");
  for (const settings of cases) {
    writeExample(params, settings);
    assert.deepEqual(readExample(new URLSearchParams(params.toString())), settings);
    assert.equal(params.get("expression"), "dialogue");
  }
  return cases.length;
}
