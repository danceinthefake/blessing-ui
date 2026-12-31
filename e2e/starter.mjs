import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { ready } from "./site.mjs";

const { unzipSync, strFromU8 } = createRequire(
  new URL("../apps/docs/package.json", import.meta.url),
)("fflate");

export async function checkStarter(browser, base) {
  for (const id of [false, true]) {
    const page = await browser.newPage({
      viewport: id ? { width: 320, height: 640 } : { width: 1366, height: 850 },
      hasTouch: true,
    });
    const downloads = [];
    const errors = [];
    page.on("download", (file) => downloads.push(file));
    page.on("pageerror", (error) => errors.push(error.message));
    try {
      await holdTemplates(page);
      const path = (id ? "/id" : "") + "/components/excerpt";
      const passage = id ? "handover" : "chapter";
      await page.goto(
        base +
          path +
          "?expression=composition&motion=off&passage=" +
          passage +
          "&reading=narration&open=true&height=7rem",
      );
      await ready(page);
      const lab = page.locator(".excerpt-lab").nth(id ? 1 : 0);
      await lab.locator("[data-customize]").tap();
      await lab.locator(".build").press("Enter");
      assert.equal(await lab.locator("dd").count(), 7);
      assert.match(await lab.locator("dd").nth(2).textContent(), /Narration/);
      assert.equal(await page.evaluate(() => window.attempts.length), 0);
      await interrupt(page, lab, id);
      await changeContext(page, lab, id);
      const download = await retry(page, lab, id);
      await verifyFiles(download, lab, id);
      await lab.locator("select").first().selectOption("continuity");
      assert.equal(await lab.locator(".review [role=status]").textContent(), "");
      await holdThroughFailure(page, lab, id);
      assert.equal(downloads.length, 1);
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  }
}

// Hold real template bodies past cancellation. An old reply must never release a newer attempt.
async function holdTemplates(page) {
  await page.addInitScript(() => {
    const request = window.fetch.bind(window);
    window.attempts = [];
    window.fetch = async (url, options) => {
      if (!String(url).startsWith("/reading-list-")) return request(url, options);
      const response = await request(url);
      return new Promise((resolve) => {
        window.attempts.push({
          signal: options.signal,
          finish: () => resolve(response),
          fail: () => resolve(new Response("", { status: 503 })),
        });
      });
    };
  });
}

async function interrupt(page, lab, id) {
  const button = lab.locator(".download");
  const status = lab.locator(".review [role=status]");
  const height = lab.locator("select").last();
  await button.press("Enter");
  await page.waitForFunction(() => window.attempts.length === 1);
  await button.press("Enter");
  assert.equal(await button.getAttribute("aria-disabled"), "true");
  await height.selectOption("9rem");
  assert.match(await status.textContent(), id ? /belum dimulai/ : /No download/);
  await height.selectOption("7rem");
  await button.press("Enter");
  await page.waitForFunction(() => window.attempts.length === 2);
  await page.evaluate(() => window.attempts[0].finish());
  assert.equal(await button.getAttribute("aria-disabled"), "true");
  await lab.getByRole("button", { name: id ? "Batalkan" : "Cancel", exact: true }).press("Enter");
  assert.ok(await button.evaluate((el) => el === document.activeElement));
  assert.match(await status.textContent(), id ? /dibatalkan/ : /canceled/);
  await button.press("Enter");
  await page.waitForFunction(() => window.attempts.length === 3);
  await lab.locator(".choices button").last().press("Enter");
  assert.ok(
    await lab
      .locator("select")
      .first()
      .evaluate((el) => el === document.activeElement),
  );
  assert.ok(await page.evaluate(() => window.attempts.every((item) => item.signal.aborted)));
  await page.evaluate(() => window.attempts.slice(1).forEach((item) => item.finish()));
  await lab.locator(".build").tap();
}

async function changeContext(page, lab, id) {
  await lab.locator(".download").press("Enter");
  await page.waitForFunction(() => window.attempts.length === 4);
  if (id) {
    await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  } else {
    await page.locator(".appearance-trigger").click();
    const panel = page.locator("#appearance-panel");
    await panel.getByRole("button", { name: "Izumi" }).click();
    await lab.getByText(/No download started/).waitFor({ state: "attached" });
    await panel.getByRole("button", { name: "Night" }).click();
    await panel.getByRole("switch").click();
    await page.keyboard.press("Escape");
  }
  assert.ok(await page.evaluate(() => window.attempts[3].signal.aborted));
  await page.evaluate(() => window.attempts[3].finish());
}

async function retry(page, lab, id) {
  const button = lab.locator(".download");
  await button.tap();
  await page.waitForFunction(() => window.attempts.length === 5);
  const edit = lab.locator(".choices button").last();
  await edit.focus();
  await page.evaluate(() => window.attempts[4].fail());
  await lab.getByText(id ? /Periksa koneksi/ : /Check your connection/).waitFor();
  assert.ok(await edit.evaluate((el) => el === document.activeElement));
  await button.press("Enter");
  await page.waitForFunction(() => window.attempts.length === 6);
  await page.keyboard.press("Tab");
  assert.ok(
    await lab
      .locator(".choices button")
      .nth(1)
      .evaluate((el) => el === document.activeElement),
  );
  const file = page.waitForEvent("download");
  await page.evaluate(() => window.attempts[5].finish());
  await lab
    .locator(".review [role=status]")
    .getByText(/reading-list\.zip/)
    .waitFor();
  assert.ok(await button.evaluate((el) => el === document.activeElement));
  return file;
}

// The next attempt must start with a new press, even when availability changes mid-press.
async function holdThroughFailure(page, lab, id) {
  const button = lab.locator(".download");
  for (const input of ["Space", "mouse"]) {
    const count = await page.evaluate(() => window.attempts.length);
    await button.press("Enter");
    await page.waitForFunction((n) => window.attempts.length === n + 1, count);
    assert.equal(await button.getAttribute("aria-busy"), "true");
    if (input === "Space") {
      await page.keyboard.down("Space");
    } else {
      await button.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
      const { x, y, width, height } = await button.boundingBox();
      await page.mouse.move(x + width / 2, y + height / 2);
      await page.mouse.down();
    }
    await page.evaluate(() => window.attempts.at(-1).fail());
    const error = lab.getByText(id ? /Periksa koneksi/ : /Check your connection/);
    await error.waitFor();
    if (input === "Space") await page.keyboard.up("Space");
    else await page.mouse.up();
    assert.equal(await button.getAttribute("aria-busy"), "false");
    assert.ok(await error.isVisible());
  }
}

async function verifyFiles(download, lab, id) {
  assert.equal(download.suggestedFilename(), "reading-list.zip");
  const archive = unzipSync(readFileSync(await download.path()));
  const source = (name) => strFromU8(archive["reading-list/" + name]);
  assert.equal(Object.keys(archive).length, 10);
  assert.equal(source("Excerpt.svelte"), await lab.locator("pre code").textContent());
  assert.deepEqual(JSON.parse(source("presentation.json")), {
    expression: "composition",
    expressionMotion: false,
  });
  assert.ok(source("index.html").includes('lang="' + (id ? "id" : "en") + '"'));
  assert.match(
    source("index.html"),
    id
      ? /data-theme="light" data-palette="megumi"/
      : /data-theme="dark" data-palette="izumi" data-motion="calm"/,
  );
  assert.match(JSON.parse(source("package.json")).dependencies["blessing-ui"], /^\d+\.\d+\.\d+$/);
  assert.equal(JSON.parse(source("labels.json")).mark, id ? "Tandai sudah dibaca" : "Mark as read");
}
