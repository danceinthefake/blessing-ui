import assert from "node:assert/strict";
import { openSync, closeSync, fstatSync, readSync } from "node:fs";
import { chromium } from "playwright";
import { start } from "./serve.mjs";

// Run only in a dedicated desktop session with Orca logging this test browser.
const log = process.env.ORCA_DEBUG_LOG;
assert(log, "Set ORCA_DEBUG_LOG to the isolated Orca session’s debug file.");
const server = await start();
const browser = await chromium.launch({
  headless: false,
  executablePath: process.env.CHROMIUM_PATH,
  args: ["--force-renderer-accessibility"],
});
const page = await browser.newPage({ reducedMotion: "reduce" });
const panels = page.locator(".panels");
const modes = ["continuity", "composition", "dialogue", "narration"];
const issues = [];
let results = 0;
try {
  page.setDefaultTimeout(15000);
  page.on("pageerror", (e) => issues.push(e.message));
  for (const route of ["chapter", "correction"]) {
    for (const language of ["en", "id"]) await review(route, language);
  }
  assert.deepEqual(issues, []);
  console.log(results, "results sent once to Orca speech output");
} finally {
  await browser.close();
  await server.close();
}

async function review(route, language) {
  await page.goto(server.resolvedUrls.local[0] + "?lang=" + language + "#" + route);
  await page.getByLabel("Block language").selectOption(language);
  await page.waitForTimeout(1000);
  for (const [i, mode] of modes.entries()) {
    const context = [route, language, mode];
    const chapter = route === "chapter";
    await page.locator(".expression").selectOption(mode);
    await panels.locator("select").focus();
    await page.keyboard.press("Tab");
    if (chapter && i % 2) await page.keyboard.press("Tab");
    await observe(context);
    await observe(context);
    if (!chapter) {
      await page.keyboard.press("Enter");
      await panels.locator("textarea").waitFor();
      await page.keyboard.press("Tab");
      if (i % 2) await page.keyboard.press("Tab");
      await observe(context);
    }
    await page.keyboard.press("Enter");
    await panels.locator("select").waitFor();
  }
}

async function observe(context) {
  // Allow the previous focus event to clear, then sample only this action’s output.
  await page.waitForTimeout(350);
  const file = openSync(log, "r");
  try {
    const offset = fstatSync(file).size;
    const status = panels.getByRole("status");
    const before = await status.innerText();
    await page.keyboard.press("Enter");
    await page.waitForTimeout(800);
    const after = await status.innerText();
    assert.notEqual(after, before);
    const bytes = Buffer.alloc(fstatSync(file).size - offset);
    readSync(file, bytes, 0, bytes.length, offset);
    const count = bytes
      .toString()
      .split("\n")
      .filter((line) => line.includes("SPEECH OUTPUT:") && line.includes(after)).length;
    if (count !== 1) issues.push([...context, after, count]);
    results++;
  } finally {
    closeSync(file);
  }
}
