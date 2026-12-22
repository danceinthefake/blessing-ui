import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
const temp = await mkdtemp(join(tmpdir(), "blessing-journey-"));
const page = await browser.newPage({
  colorScheme: "dark",
  permissions: ["clipboard-read", "clipboard-write"],
});
const errors = [];
const button = (name) => page.getByRole("button", { name, exact: true });
const follow = (name) => page.getByRole("link", { name }).click();

try {
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(server.resolvedUrls.local[0]);
  await follow("Get started");
  await follow("Try the Excerpt guide");
  await button("Shift handover").click();
  await button("Expand full").click();
  await follow("Customize in playground");
  await page.locator(".modes button").nth(3).click();
  await button("Izumi").click();
  await page.getByLabel("Mood").selectOption("dark");
  await page.getByRole("switch", { name: "Expression animation" }).click();
  await page.getByLabel("Preview height").selectOption("7rem");
  await button("Copy code").click();
  await button("Copied").waitFor();
  const copy = await page.evaluate(() => navigator.clipboard.readText());
  await follow("Build this app");
  await page.locator(".project").waitFor();
  await checkLayouts();
  const download = button("Download starter ↓");
  await page.route("**/reading-list.tar.gz?*", (route) => route.abort(), { times: 1 });
  await download.click();
  await page.getByText(/Retry the download/).waitFor();
  const pending = page.waitForEvent("download", { timeout: 15000 });
  await download.press("Enter");
  const file = await pending;
  const archive = join(temp, "starter.tgz");
  await file.saveAs(archive);
  execFileSync("tar", ["xzf", archive, "-C", temp]);
  const root = join(temp, "reading-list");
  assert.equal(await readFile(join(root, "Excerpt.svelte"), "utf8"), copy);
  await checkProject(root);
  assert.deepEqual(errors, []);
  console.log(
    "Passed homepage to installed app, interrupted download, exact code, expansion, reader, read status and 6 axe scans",
  );
} finally {
  await browser.close();
  await server.close();
  await rm(temp, { recursive: true, force: true });
}

async function checkProject(root) {
  for (const command of ["install", "build"])
    execFileSync("pnpm", ["--dir", root, command], { stdio: "inherit" });
  const require = createRequire(join(root, "package.json"));
  const { preview } = await import(pathToFileURL(require.resolve("vite")).href);
  const app = await preview({ root, configFile: false, preview: { host: "127.0.0.1", port: 0 } });
  try {
    await page.goto(app.resolvedUrls.local[0]);
    assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
    const excerpt = page.locator(".bless-excerpt");
    assert.equal(await excerpt.getAttribute("data-bless-expression"), "narration");
    assert.equal(await excerpt.getAttribute("data-expression-motion"), "off");
    assert.equal(await page.locator("html").getAttribute("data-palette"), "izumi");
    assert.match(await excerpt.innerText(), /Rina will call/);
    await button("Collapse").click();
    assert.equal(
      await page
        .locator(".bless-excerpt__viewport")
        .evaluate((el) => getComputedStyle(el).maxHeight),
      "112px",
    );
    await button("Open reader").click();
    await page.getByRole("dialog").waitFor();
    await page.keyboard.press("Escape");
    await button("Mark as read").click();
    await page.getByText("Read this session").waitFor();
    await button("Mark as unread").click();
    await page.getByText("Still to read").waitFor();
    await checkLayouts();
  } finally {
    await app.close();
  }
}
async function checkLayouts() {
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  for (const width of [320, 820, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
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
