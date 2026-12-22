import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { start } from "./serve.mjs";
const server = await start();
const browser = await chromium.launch();
try {
  const { items, search, stories, storyItems } = await server.ssrLoadModule("/catalog.ts");
  const source = readFileSync(
    new URL("../../packages/svelte/src/index.ts", import.meta.url),
    "utf8",
  );
  const exports = [...source.matchAll(/default as (Bless\w+) } from "\.\/components/g)].map(
    (m) => m[1],
  );
  assert.deepEqual(new Set(items.flatMap((i) => i.names)), new Set(exports));
  for (const name of exports) assert(search("components", "", name)[0].names.includes(name), name);
  assert.equal(search("components", "", "BlessWatermark")[0].slug, "watermark");
  for (const item of items) {
    if (item.slug)
      assert(
        existsSync(
          new URL("../../apps/docs/" + item.type + "/" + item.slug + ".md", import.meta.url),
        ),
        item.slug,
      );
    if (item.preview)
      assert(
        existsSync(
          new URL("../../apps/docs/public/preview-" + item.slug + ".png", import.meta.url),
        ),
        item.slug,
      );
  }
  for (const story of stories) {
    const [block, ...parts] = storyItems(story);
    assert.equal(search("explore", "", story.label)[0].slug, story.slug);
    for (const part of parts) assert(block.parts.includes(part.names[0]), part.title);
  }
  const page = await browser.newPage({ colorScheme: "dark" });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  await page.goto(server.resolvedUrls.local[0]);
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const nav = async (name) => {
    await page.getByRole("link", { name, exact: true }).click();
    await page.locator(".catalog h1", { hasText: name }).waitFor();
  };
  const field = page.getByRole("searchbox");
  const first = page.locator(".tile").first();
  const dialog = page.getByRole("dialog");
  const focused = async (el) => assert(await el.evaluate((e) => e === document.activeElement));
  await nav("Explore");
  await page.locator(".story").waitFor();
  for (const task of ["Publish a story", "Book a visit", "Recover a list", "Approve hours"]) {
    await button(task).click();
    assert.equal(await page.locator(".tile").count(), 5);
    await page.locator(".shot img").evaluate((img) => img.decode());
  }
  const opener = button("Explore Timesheet");
  await opener.press("Enter");
  await dialog.getByRole("button", { name: "ApprovalFlow" }).click();
  assert.equal(await dialog.locator("h2").textContent(), "ApprovalFlow");
  await button("← Back").click();
  assert.equal(await dialog.locator("h2").textContent(), "Timesheet");
  await page.keyboard.press("Escape");
  await focused(opener);
  await page.keyboard.press("/");
  await focused(field);
  await field.fill("BlessField");
  assert.match(await first.innerText(), /Form\b/);
  await first.click();
  assert.match(await dialog.innerText(), /BlessField/);
  await button("Close ×").click();
  await focused(first);
  assert.equal(await field.inputValue(), "BlessField");
  await field.fill("unknown999");
  await page.getByText("No matches", { exact: true }).waitFor();
  await button("Reset").click();
  await focused(field);
  await nav("Components");
  await field.fill("data table");
  assert.match(await first.innerText(), /DataTable/);
  await field.fill("Button");
  await first.click();
  await dialog.getByText("Next →", { exact: true }).click();
  const related = dialog.locator(".links button").first();
  const name = await related.innerText();
  await related.click();
  await button("← Back").click();
  assert.equal(await related.innerText(), name);
  await page.keyboard.press("Escape");
  await field.fill("Excerpt");
  await first.click();
  assert.equal(await dialog.getByRole("link").getAttribute("href"), "#excerpt");
  await page.keyboard.press("Escape");
  await nav("Blocks");
  await button("Next →").click();
  await page.getByText("2 / 8", { exact: true }).waitFor();
  await page.getByLabel("Filter by group").selectOption({ label: "Work" });
  await field.fill("timesheet");
  assert.match(await first.innerText(), /Timesheet/);
  await button("Reset").click();
  for (const name of ["Components", "Blocks", "Explore"]) {
    await nav(name);

    for (const width of [320, 390, 820, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        [name, width].join(" "),
      );
      await scan();
      await first.click();
      await dialog.waitFor();
      await scan();
      await page.keyboard.press("Escape");
    }
  }
  assert.deepEqual(errors, []);
  console.log("4 tasks, search, filters, focus, pagination and 24 axe scans passed");
  async function scan() {
    const issues = await page.evaluate(async () =>
      (await window.axe.run()).violations.map((v) => [
        v.id,
        v.nodes[0].failureSummary,
        v.nodes[0].target,
      ]),
    );
    if (issues.length) errors.push(issues);
  }
} finally {
  await browser.close();
  await server.close();
}
