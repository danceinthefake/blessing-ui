import assert from "node:assert/strict";
import { ready } from "./site.mjs";

export async function checkCopy(browser, base) {
  for (const id of [false, true]) {
    const page = await browser.newPage({
      viewport: { width: 320, height: 640 },
      hasTouch: true,
      reducedMotion: "reduce",
    });
    const root = base + (id ? "/id" : "");
    try {
      await page.addInitScript(() => {
        window.writes = [];
        Object.defineProperty(navigator, "clipboard", {
          value: {
            writeText: (text) => new Promise((resolve, reject) => {
              window.writes.push({ text, resolve, reject });
            }),
          },
        });
        document.addEventListener("copy", (event) => {
          event.preventDefault();
          window.copied = getSelection().toString();
        });
      });
      await commands(page, root, id);
      await editedDemo(page, root, id);
      await blockSource(page, root, id);
    } finally {
      await page.close();
    }
  }
  console.log("Copy recovery, selection and late replies passed in both languages.");
}

async function commands(page, root, id) {
  await page.goto(root + "/guide/install");
  await ready(page);
  const command = page.locator(".install-guide .blocks .install-code.active");
  const tabs = page.locator(".install-guide .tabs label");
  const button = command.getByRole("button");
  for (const outcome of ["resolve", "reject"]) {
    await button.press("Enter");
    await tabs.nth(1).tap();
    await tabs.first().tap();
    await settle(page, outcome);
    await checkReady(command, id ? "Salin perintah" : "Copy command");
  }
  await recover(page, command, id ? "Pilih perintah" : "Select command");
  await tabs.nth(1).tap();
  await tabs.first().tap();
  await checkReady(command, id ? "Salin perintah" : "Copy command");
  await button.press("Space");
  await settle(page, "resolve");
  assert.equal(await command.getByRole("status").textContent(), id ? "Disalin" : "Copied");
  await recover(page, page.locator(".install-code.language-svelte").first(), id ? "Pilih kode" : "Select code");
}

async function editedDemo(page, root, id) {
  await page.goto(root + "/components/button");
  await ready(page);
  const lab = page.locator(".button-lab");
  const toggle = lab.locator(".demo__toggle");
  const code = lab.locator(".install-code");
  await toggle.tap();
  const variant = lab.locator("select").first();
  for (const outcome of ["resolve", "reject"]) {
    await code.getByRole("button").press("Enter");
    await variant.selectOption("solid");
    await variant.selectOption("outline");
    await settle(page, outcome);
    await checkReady(code, id ? "Salin kode" : "Copy code");
  }
  await variant.selectOption("solid");
  await recover(page, code, id ? "Pilih kode" : "Select code");
  await toggle.tap();
  await toggle.tap();
  await checkReady(code, id ? "Salin kode" : "Copy code");
}

async function recover(page, region, label) {
  const button = region.getByRole("button");
  const text = await region.locator("pre").textContent();
  const before = await page.evaluate(() => window.writes.length);
  await button.press("Enter");
  await page.keyboard.press("Space");
  assert.equal(await button.getAttribute("aria-disabled"), "true");
  assert.equal(await page.evaluate(() => window.writes.at(-1).text), text);
  await settle(page, "reject");
  assert.equal(await button.innerText(), label);
  assert.ok(await button.evaluate((el) => el === document.activeElement));
  assert.ok((await region.getByRole("status").textContent()).includes(label));
  const box = await button.boundingBox();
  assert.ok(box.width >= 44 && box.height >= 44 && box.x >= 0 && box.x + box.width <= 320);
  await page.keyboard.press("Space");
  assert.equal(await page.evaluate(() => getSelection().toString()), text);
  await page.keyboard.press("ControlOrMeta+c");
  assert.equal(await page.evaluate(() => window.copied), text);
  await page.evaluate(() => getSelection().removeAllRanges());
  await button.tap();
  assert.equal(await page.evaluate(() => getSelection().toString()), text);
  assert.equal(await page.evaluate(() => window.writes.length), before + 1);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
}

async function blockSource(page, root, id) {
  await page.goto(root + "/blocks/timesheet");
  await ready(page);
  const toggle = page.locator(".block__toggle");
  const panel = page.locator(".block__code");
  const file = panel.locator('[data-copy="file"]');
  const all = panel.locator('[data-copy="all"]');
  const select = panel.locator("select");
  const fallback = panel.locator("textarea");
  await toggle.tap();
  // Expire one download immediately without making the suite sleep for 30 seconds.
  await page.evaluate(() => {
    const timeout = AbortSignal.timeout;
    AbortSignal.timeout = (ms) => {
      AbortSignal.timeout = timeout;
      window.deadline = ms;
      return AbortSignal.abort();
    };
  });
  await all.press("Enter");
  await panel.getByRole("status").getByText(id ? /Berkas gagal dimuat/ : /Could not load/).waitFor();
  assert.equal(await page.evaluate(() => window.deadline), 30000);
  assert.equal(await page.evaluate(() => window.writes.length), 0);
  assert.ok(await all.isEnabled());
  assert.equal(await select.inputValue(), "index.svelte");
  await file.press("Enter");
  const downloads = [];
  page.on("request", (request) => {
    if (request.url().endsWith("/block-src/timesheet.json")) downloads.push(request.url());
  });
  // Both changes land before the first fetch can finish.
  await select.evaluate((el) => {
    for (const file of ["useTimesheet.svelte.ts", "api.ts"]) {
      el.value = file;
      el.dispatchEvent(new Event("change", { bubbles: true }));
    }
  });
  await panel.getByRole("status").getByText(/^api.ts$/).waitFor();
  assert.equal(downloads.length, 1);
  await settle(page, "reject");
  assert.equal(await panel.getByRole("status").textContent(), "api.ts");
  assert.ok(await fallback.isHidden());

  await all.press("Enter");
  await toggle.tap();
  await toggle.tap();
  await settle(page, "resolve");
  assert.equal(await panel.getByRole("status").textContent(), "");
  const files = await page.evaluate(async () => (await fetch(document.querySelector(".block").dataset.source)).json());
  const names = await select.locator("option").evaluateAll((options) => options.map((el) => el.value));
  const bundle = names.map((name) => `/* ---- ${name} ---- */\n${files[name]}`).join("\n\n");
  for (const [button, expected, label] of [
    [file, files["api.ts"], id ? "Pilih berkas" : "Select file"],
    [all, bundle, id ? "Pilih semua" : "Select all"],
  ]) {
    await button.press("Enter");
    assert.equal(await page.evaluate(() => window.writes.at(-1).text), expected);
    await settle(page, "reject");
    assert.ok(await fallback.isHidden());
    assert.equal(await button.innerText(), label);
    await button.press("Space");
    assert.equal(await fallback.inputValue(), expected);
    assert.ok(await fallback.evaluate((el) =>
      el.readOnly && el === document.activeElement && el.selectionStart === 0 && el.selectionEnd === el.value.length,
    ));
  }
  assert.equal(await page.evaluate(() => window.writes.length), 4);
  await select.selectOption("index.svelte");
  assert.ok(await fallback.isHidden());
  assert.equal(await fallback.inputValue(), "");
}

async function settle(page, outcome) {
  await page.evaluate((action) => window.writes.at(-1)[action](), outcome);
}

async function checkReady(region, label) {
  assert.ok(await region.getByRole("button", { name: label }).isEnabled());
  assert.equal(await region.getByRole("status").textContent(), "");
  assert.equal(await region.evaluate(() => getSelection().toString()), "");
}
