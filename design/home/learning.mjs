import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { start } from "./serve.mjs";
const { compile } = createRequire(new URL("../../packages/svelte/package.json", import.meta.url))(
  "svelte/compiler",
);
const server = await start();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    permissions: ["clipboard-read", "clipboard-write"],
    colorScheme: "dark",
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(server.resolvedUrls.local[0] + "#components");
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const dialog = page.getByRole("dialog");
  const reader = button("Open reader");
  const example = page.locator(".bless-excerpt");
  await page.getByRole("searchbox").fill("excerpt");
  await page.locator(".tile").first().click();
  await dialog.getByRole("link").click();
  await button("Expand full").press("Space");
  await button("Shift handover").click();
  assert(await button("Expand full").isVisible());
  await button("Chapter").click();
  assert(await button("Collapse").isVisible());
  for (const topic of ["Chapter", "Shift handover"]) {
    await button(topic).click();
    await button("Copy code").click();
    await button("Copied").waitFor();
    const code = await page.evaluate(() => navigator.clipboard.readText());
    assert.equal(code, await page.locator("pre code").textContent());
    compile(code, { generate: false });
    for (let i = 0; i < 6; i++) {
      await page.getByLabel("Palette").selectOption({ index: i });
      await page.locator(".brief select").selectOption({ index: i % 4 });
      const width = [320, 390, 800, 860, 1024, 1440][i];
      await page.setViewportSize({ width, height: 900 });
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        topic + width,
      );
      const expanded = topic === "Chapter";
      assert.equal(
        await example.locator("[aria-expanded]").getAttribute("aria-expanded"),
        String(expanded),
      );
      await scan();
      await reader.press("Enter");
      await dialog.waitFor();
      assert.match(await dialog.innerText(), expanded ? /send him off/ : /Rina will call/);
      assert.equal(
        await dialog.getAttribute("data-bless-expression"),
        await example.getAttribute("data-bless-expression"),
      );
      await scan();
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      assert(await reader.evaluate((e) => document.activeElement === e));
    }
  }
  await button("Chapter").click();
  await button("Collapse").click();
  await button("Expand full").waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "Excerpt guide passed both examples, snippet compilation, clipboard, reader, focus and 24 axe scans",
  );
  async function scan() {
    const issues = await page.evaluate(async () =>
      (await window.axe.run()).violations.map((v) => [
        v.id,
        v.nodes[0].target,
        v.nodes[0].failureSummary,
      ]),
    );
    if (issues.length) errors.push(issues);
  }
} finally {
  await browser.close();
  await server.close();
}
