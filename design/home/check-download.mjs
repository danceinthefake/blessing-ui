import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { chromium, firefox } from "playwright";
import { start } from "./serve.mjs";

const server = await start();
const engine = process.argv.includes("--firefox") ? firefox : chromium;
const browser = await engine.launch();
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
const downloads = [];
const errors = [];
page.setDefaultTimeout(6000);
page.on("download", (file) => downloads.push(file));
page.on("pageerror", (error) => errors.push(error.message));
const download = page.getByRole("button", { name: /Download starter/ });
const copy = page.getByRole("button", { name: "Copy example link" });
const palette = page.getByLabel("Palette");
const mood = page.getByLabel("Mood");
const status = page.locator(".project [role=status]");
const field = page.getByLabel("Local example link");
const count = () => page.evaluate(() => window.jobs.length);

async function startAction(button, key = "Enter") {
  const index = await count();
  await button.press(key);
  assert.equal(await count(), index + 1);
  return {
    aborted: () => page.evaluate((i) => window.jobs[i].signal.aborted, index),
    finish: () => page.evaluate((i) => window.jobs[i].resolve(), index),
    fail: () =>
      page.evaluate(
        (i) => window.jobs[i].reject(new Error("Interrupted")),
        index,
      ),
  };
}

async function audit() {
  assert.deepEqual(
    await page.evaluate(async () =>
      (await window.axe.run()).violations.map((v) => [v.id, v.nodes[0].target]),
    ),
    [],
  );
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
}

try {
  // Delay the body even after abort. The UI must ignore late results independently
  // of transport cancellation. journey.mjs exercises the real archive and clipboard.
  await page.addInitScript(() => {
    window.jobs = [];
    function hold(signal, value) {
      return new Promise((resolve, reject) => {
        window.jobs.push({ signal, resolve: () => resolve(value), reject });
      });
    }
    const fetch = window.fetch;
    window.fetch = async (url, init) => {
      if (!String(url).startsWith("/reading-list.tar.gz?"))
        return fetch(url, init);
      return {
        ok: true,
        headers: new Headers({ "Content-Type": "application/gzip" }),
        blob: () => hold(init.signal, new Blob([url])),
      };
    };
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: () => hold() },
    });
  });
  await page.goto(
    server.resolvedUrls.local[0] +
      "?passage=handover&open=true&reading=narration&mood=dark&palette=Izumi&motion=false&height=7rem#project",
  );
  await status.waitFor({ state: "attached" });
  await page.addScriptTag({
    path: createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
  });
  await page.evaluate(() => document.fonts.ready);
  const box = await download.boundingBox();
  assert(box.y + box.height <= 768);
  await page.keyboard.press("Tab");
  assert(await download.evaluate((el) => el === document.activeElement));
  const original = await startAction(download);
  await copy.press("Enter");
  await download.press("Space");
  assert.equal(await count(), 1);
  assert.match(await status.innerText(), /Preparing/);
  await audit();

  await palette.selectOption("Megumi");
  assert(await original.aborted());
  assert.match(await status.innerText(), /No download started/);
  assert.deepEqual(await download.boundingBox(), box);
  await audit();

  // The original request completes while its replacement is waiting.
  const replacement = await startAction(download);
  await original.finish();
  assert.match(await status.innerText(), /Preparing/);
  assert(await download.isDisabled());
  const file = page.waitForEvent("download");
  await replacement.finish();
  const query = new URL(
    await readFile(await (await file).path(), "utf8"),
    page.url(),
  ).searchParams;
  assert.equal(query.get("palette"), "Megumi");
  assert.equal(query.get("expression"), "narration");
  assert.match(await status.innerText(), /Download requested/);

  // Switching back to identical settings must not revive an old request.
  const interrupted = await startAction(download);
  await mood.selectOption("golden");
  await mood.selectOption("dark");
  assert(await interrupted.aborted());
  await interrupted.fail();
  assert.equal(await status.innerText(), "");

  const departed = await startAction(download);
  await page.getByRole("link", { name: "Edit in playground" }).click();
  await page.locator(".output code").waitFor();
  assert(await departed.aborted());
  await page.goBack();
  const staleLink = await startAction(copy);
  await departed.finish();
  assert.match(await status.innerText(), /Copying/);
  await palette.selectOption("Izumi");
  await staleLink.finish();
  assert.match(await status.innerText(), /Copy the link again/);

  await page.setViewportSize({ width: 320, height: 800 });
  const staleFallback = await startAction(copy, "Space");
  await palette.selectOption("Megumi");
  await palette.selectOption("Izumi");
  const failedDownload = await startAction(download);
  await staleFallback.fail();
  assert.equal(await field.count(), 0);
  assert.match(await status.innerText(), /Preparing/);
  await failedDownload.fail();
  assert.match(await status.innerText(), /Retry the download/);
  await audit();
  // A held key must not launch another action after its first one finishes.
  await copy.focus();
  await page.keyboard.down("Enter");
  await page.evaluate(() =>
    window.jobs.at(-1).reject(new Error("Clipboard unavailable")),
  );
  await field.waitFor();
  await page.keyboard.down("Enter");
  await page.keyboard.up("Enter");
  assert.equal(await count(), 8);
  assert.equal(
    new URL(await field.inputValue()).searchParams.get("palette"),
    "Izumi",
  );
  await audit();
  await mood.selectOption("light");
  await mood.selectOption("dark");
  assert.equal(await field.count(), 0);
  assert.equal(await status.innerText(), "");
  const cancel = page.getByRole("button", { name: "Cancel download" });
  const summary = await page.locator(".project dl").innerText();
  const url = page.url();
  const stopped = await startAction(download);
  await page.keyboard.press("Tab");
  assert(await cancel.evaluate((el) => el === document.activeElement));
  await audit();
  await page.keyboard.press("Space");
  assert(await stopped.aborted());
  assert(await download.evaluate((el) => el === document.activeElement));
  assert.equal(await cancel.count(), 0);
  assert.match(await status.innerText(), /Download canceled/);
  assert.equal(page.url(), url);
  assert.equal(await page.locator(".project dl").innerText(), summary);
  await audit();

  // Even if the first server response arrives, the retry owns the screen.
  const retry = await startAction(download);
  await stopped.finish();
  assert(await download.isDisabled());
  assert.match(await status.innerText(), /Preparing/);
  await cancel.click();
  assert(await retry.aborted());
  const link = await startAction(copy);
  await retry.fail();
  assert.match(await status.innerText(), /Copying/);
  await link.finish();
  assert.match(await status.innerText(), /Link copied/);

  for (const target of [download, copy]) {
    const waiting = await startAction(download);
    await target.hover({ force: true });
    const before = await count();
    await page.mouse.down();
    await waiting.fail();
    await page.mouse.up();
    assert.equal(await count(), before);
    assert.match(await status.innerText(), /Retry the download/);
  }
  // If the server wins the race, don't leave focus on a removed action.
  const final = await startAction(download);
  await cancel.focus();
  await final.fail();
  assert(await download.evaluate((el) => el === document.activeElement));
  assert.equal(await cancel.count(), 0);
  assert.equal(await count(), 14);
  assert.equal(downloads.length, 1);
  assert.deepEqual(errors, []);
  console.log(
    "14 delayed actions, one matching download and six axe scans passed",
  );
} finally {
  await browser.close();
  await server.close();
}
