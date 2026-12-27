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
  hasTouch: true,
  permissions: ["clipboard-read", "clipboard-write"],
});
const errors = [];
const button = (name) => page.getByRole("button", { name, exact: true });
const follow = (name) => page.getByRole("link", { name }).click();

const [handover, chapter] = [
  {
    name: "Shift handover",
    title: "Friday handover",
    text: /Rina will call/,
    expression: "narration",
    mood: "dark",
    palette: "Izumi",
    height: "7rem",
    open: true,
    motion: false,
    reader: true,
  },
  {
    name: "Chapter",
    title: "The last train",
    text: /send him off/,
    expression: "composition",
    mood: "golden",
    palette: "Megumi",
    height: "9rem",
    open: false,
    motion: true,
    reader: false,
  },
];
const journeys = [
  handover,
  chapter,
  { ...chapter, expression: "continuity", mood: "light", reader: true },
  { ...handover, expression: "dialogue", palette: "Utaha", height: "11rem", reader: false },
];

try {
  page.setDefaultTimeout(6000);
  page.on("pageerror", (e) => errors.push(e.message));
  for (const sample of journeys) await runJourney(sample);
  assert.deepEqual(errors, []);
  console.log(
    "Four journeys passed reload, link, retry, exact code, installed app, keyboard, reset and 36 axe scans",
  );
} finally {
  await browser.close();
  await server.close();
  await rm(temp, { recursive: true, force: true });
}

async function runJourney(sample) {
  await page.goto(server.resolvedUrls.local[0] + "#b");
  await follow("Get started");
  await follow("Try the Excerpt guide");
  await button(sample.name).click();
  if (sample.open) await button("Expand full").click();
  await page.locator(".brief select").selectOption(sample.expression);
  await page.reload();
  await button(sample.open ? "Collapse" : "Expand full").waitFor();
  assert.equal(await page.locator(".brief select").inputValue(), sample.expression);
  assert.equal(await button(sample.name).getAttribute("aria-pressed"), "true");
  await follow("Customize in playground");
  assert.equal(await button(sample.expression).getAttribute("aria-pressed"), "true");
  await button(sample.palette).click();
  await page.getByLabel("Mood").selectOption(sample.mood);
  if (!sample.motion) await page.getByRole("switch", { name: "Expression animation" }).click();
  if (!sample.reader) await page.getByRole("switch", { name: "Offer focused reader" }).click();
  await page.getByLabel("Preview height").selectOption(sample.height);
  await button("Copy code").click();
  await button("Copied").waitFor();
  const copy = await page.evaluate(() => navigator.clipboard.readText());
  await page.reload();
  assert.equal(await page.locator(".output code").textContent(), copy);
  await follow("Build this app");
  await page.locator(".project").waitFor();
  await page.goBack();
  assert.equal(await page.locator(".output code").textContent(), copy);
  await page.goForward();
  const project = page.locator(".project .paper");
  await project.waitFor();
  const summary = await project.innerText();
  await page.reload();
  assert.equal(await project.innerText(), summary);
  await button("Copy example link").press("Enter");
  await page.getByText(/Link copied/).waitFor();
  const link = await page.evaluate(() => navigator.clipboard.readText());
  await page.goto("about:blank");
  await page.goto(link);
  assert.equal(await project.innerText(), summary);
  assert.equal(await project.locator("h2").innerText(), sample.title);
  await page.getByText(/Reloading the app also clears the mark/).waitFor();
  await checkLayouts();
  const root = await downloadStarter();
  assert.equal(await readFile(join(root, "Excerpt.svelte"), "utf8"), copy);
  await checkProject(root, sample);
}

async function downloadStarter() {
  const destination = await mkdtemp(join(temp, "example-"));
  const download = button("Download starter ↓");
  await page.route("**/reading-list.tar.gz?*", (route) => route.abort(), { times: 1 });
  await download.click();
  await page.getByText(/Retry the download/).waitFor();
  const pending = page.waitForEvent("download", { timeout: 15000 });
  await download.press("Enter");
  const file = await pending;
  const archive = join(destination, "starter.tgz");
  await file.saveAs(archive);
  execFileSync("tar", ["xzf", archive, "-C", destination]);
  return join(destination, "reading-list");
}

async function checkProject(root, sample) {
  for (const command of ["install", "build"])
    execFileSync("pnpm", ["--dir", root, command], { stdio: "inherit" });
  const require = createRequire(join(root, "package.json"));
  const { preview } = await import(pathToFileURL(require.resolve("vite")).href);
  const app = await preview({ root, configFile: false, preview: { host: "127.0.0.1", port: 0 } });
  try {
    await page.goto(app.resolvedUrls.local[0]);
    assert.equal(await page.locator("html").getAttribute("data-theme"), sample.mood);
    const excerpt = page.locator(".bless-excerpt");
    assert.equal(await excerpt.getAttribute("data-bless-expression"), sample.expression);
    assert.equal(
      await excerpt.getAttribute("data-expression-motion"),
      sample.motion ? "on" : "off",
    );
    assert.equal(
      await page.locator("html").getAttribute("data-palette"),
      sample.palette.toLowerCase(),
    );
    await button(sample.open ? "Collapse" : "Expand full").waitFor();
    for (const target of await excerpt.locator("footer button").all()) {
      const box = await target.boundingBox();
      assert(box.width >= 44 && box.height >= 44, await target.innerText());
    }
    if (!sample.open) await button("Expand full").click();
    assert.match(await excerpt.innerText(), sample.text);
    await button("Collapse").click();
    assert.equal(
      await page
        .locator(".bless-excerpt__viewport")
        .evaluate((el) => getComputedStyle(el).maxHeight),
      parseInt(sample.height, 10) * 16 + "px",
    );
    assert.equal(await button("Open reader").count(), Number(sample.reader));
    if (sample.reader) {
      const reader = button("Open reader");
      await reader.press("Enter");
      await page.getByRole("dialog").waitFor();
      await page.keyboard.press("Escape");
      await page.getByRole("dialog").waitFor({ state: "hidden" });
      assert(await reader.evaluate((el) => document.activeElement === el));
    }
    await checkReadingMark(sample);
    await checkDesktopMark(app.resolvedUrls.local[0]);
  } finally {
    await app.close();
  }
}

async function checkReadingMark(sample) {
  const mark = button("Mark as read");
  const undo = button("Mark as unread");
  const status = page.locator("main > footer [role=status]");
  assert.equal(await status.innerText(), "Still to read");
  assert.equal(await page.locator("#reset").innerText(), "Reloading clears the mark.");
  assert.equal(await mark.getAttribute("aria-describedby"), "reset");
  await mark.press("Space");
  assert.equal(await status.innerText(), "Marked as read");
  assert(await undo.evaluate((el) => document.activeElement === el));
  const box = await undo.boundingBox();
  assert(box.width >= 44 && box.height >= 44);
  await checkLayouts();
  await undo.press("Enter");
  assert.equal(await status.innerText(), "Still to read");
  assert(await mark.evaluate((el) => document.activeElement === el));
  await mark.tap();
  assert.equal(await status.innerText(), "Marked as read");
  await page.reload();
  await mark.waitFor();
  assert.equal(await status.innerText(), "Still to read");
  await button(sample.open ? "Collapse" : "Expand full").waitFor();
  const excerpt = page.locator(".bless-excerpt");
  assert.match(await excerpt.innerText(), new RegExp(sample.title));
  assert.equal(await excerpt.getAttribute("data-bless-expression"), sample.expression);
  await checkLayouts();
}

// Touch emulation raises the minimum target size. Check the desktop default separately.
async function checkDesktopMark(url) {
  const desktop = await browser.newPage();
  try {
    await desktop.goto(url);
    const action = desktop.locator("main > footer button");
    for (const label of ["Mark as read", "Mark as unread"]) {
      assert.equal(await action.innerText(), label);
      const box = await action.boundingBox();
      assert(box.width >= 44 && box.height >= 44);
      await action.click();
    }
  } finally {
    await desktop.close();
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
