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
    reducedMotion: "no-preference",
  });
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(server.resolvedUrls.local[0] + "#excerpt");
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const card = page.locator(".bless-excerpt");
  const cue = () => card.evaluate((el) => getComputedStyle(el, "::after").animationName);
  const code = () => page.locator(".output code").textContent();
  const playground = page.getByRole("link", { name: "Playground", exact: true });
  await button("Shift handover").click();
  await button("Expand full").press("Space");
  await page.getByRole("link", { name: /Customize in playground/ }).click();
  await page.locator(".bench").waitFor();
  assert(await button("Collapse").isVisible());
  const initial = await card.elementHandle();
  const animations = ["bless-follow", "bless-frame", "bless-answer", "bless-read"];
  for (const [i, width] of [320, 390, 768, 921, 1024, 1440].entries()) {
    await page.setViewportSize({ width, height: 900 });
    await page.locator(".swatches button").nth(i).click();
    const palette = await page.getByLabel("Palette", { exact: true }).inputValue();
    for (const [j, animation] of animations.entries()) {
      await page.locator(".modes button").nth(j).click();
      assert.equal(await cue(), animation);
      assert(await card.evaluate((e, prior) => e === prior, initial));
      const snippet = await code();
      assert(
        snippet.includes(
          'expression: "' + (await card.getAttribute("data-bless-expression")) + '"',
        ),
      );
      assert(snippet.includes('data-palette="' + palette.toLowerCase() + '"'));
      assert(snippet.includes("let open = $state(true)"));
      compile(snippet, { generate: false });
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        [width, j].join(" "),
      );
      const issues = await page.evaluate(async () =>
        (await window.axe.run()).violations.map((v) => [
          v.id,
          v.nodes[0].target,
          v.nodes[0].failureSummary,
        ]),
      );
      if (issues.length) errors.push(issues);
    }
  }
  await page.getByRole("switch", { name: "Expression animation" }).press("Space");
  assert.equal(await cue(), "none");
  await page.getByRole("switch", { name: "Offer focused reader" }).click();
  assert.equal(await button("Open reader").count(), 0);
  await page.getByLabel("Preview height").selectOption("7rem");
  await button("Copy code").click();
  await button("Copied").waitFor();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  assert.equal(copied, await code());
  for (const text of [
    "Friday handover",
    "expressionMotion: false",
    'maxHeight="7rem"',
    "reader={false}",
  ])
    assert(copied.includes(text));
  await page.getByRole("link", { name: /Excerpt guide/ }).click();
  await page.locator(".lesson").waitFor();
  await playground.click();
  await page.locator(".bench").waitFor();
  assert.equal(await code(), copied);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await button("Reset settings").click();
  await page.getByText(/system requests reduced motion/).waitFor();
  assert.equal(await cue(), "none");
  assert(await button("Collapse").isVisible());
  assert(await button("Open reader").isVisible());
  await button("Chapter").click();
  assert(await button("Expand full").isVisible());
  assert.equal(await page.getByLabel("Palette", { exact: true }).inputValue(), "Megumi");
  assert.deepEqual(errors, []);
  console.log(
    "24 palette, Expression, snippet and axe cases passed with motion, reset, clipboard and guide navigation",
  );
} finally {
  await browser.close();
  await server.close();
}
