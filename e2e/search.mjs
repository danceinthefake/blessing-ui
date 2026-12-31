import assert from "node:assert/strict";
import { ready } from "./site.mjs";

export async function checkSearch(browser, base) {
  for (const prefix of ["", "/id"]) {
    const page = await browser.newPage({
      viewport: prefix ? { width: 320, height: 320 } : { width: 1366, height: 850 },
      hasTouch: !!prefix,
      reducedMotion: "reduce",
    });
    try {
      await searchJourney(page, base, prefix);
    } finally {
      await page.close();
    }
  }
  const example = await browser.newPage();
  try {
    await example.goto(base + "/components/command");
    await ready(example);
    await example.keyboard.press("Control+k");
    await example.locator(".bless-command:visible").first().waitFor();
    assert.equal(await example.locator(".kit-search[open]").count(), 0);
  } finally {
    await example.close();
  }
  console.log("Search loading, recovery, focus and destinations passed in both languages.");
}

async function searchJourney(page, base, prefix) {
  const requests = [];
  let release;
  const pending = new Promise((resolve) => { release = resolve; });
  await page.route("**/search*.json", async (route) => {
    requests.push(route.request().url());
    if (requests.length === 1) {
      await pending;
      return route.fulfill({ status: 503 });
    }
    return route.continue();
  });
  await page.goto(base + prefix + "/guide/install");
  await ready(page);
  assert.deepEqual(requests, []);
  const origin = page.locator(".install-guide .code-tools button").first();
  await page.evaluate(() => document.fonts.ready);
  await origin.evaluate((node) => {
    node.scrollIntoView({ behavior: "instant", block: "center" });
    node.focus({ preventScroll: true });
  });
  const position = await page.evaluate(() => scrollY);
  const dialog = page.locator(".kit-search");
  const input = dialog.getByRole("combobox");
  const results = dialog.getByRole("option");
  const status = dialog.getByRole("status");

  // Type before the download completes, then leave the dialog while it is pending.
  await page.keyboard.press("Control+k");
  await input.waitFor();
  assert.ok(await input.evaluate((node) => node === document.activeElement));
  await page.keyboard.type("BlessPasswordInput");
  await page.keyboard.press("Control+k");
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  release();
  await dialog.locator("section > button:not([hidden])").waitFor({ state: "attached" });
  assert.equal(await dialog.isVisible(), false);
  assert.ok(await origin.evaluate((node) => node === document.activeElement));
  assert.equal(await page.evaluate(() => scrollY), position);

  await page.keyboard.press("/");
  const retry = dialog.getByRole("button", { name: prefix ? "Coba lagi" : "Retry" });
  await retry.click();
  await results.first().waitFor();
  assert.equal(await input.inputValue(), "BlessPasswordInput");
  const url = base + (prefix ? "/search-id.json" : "/search.json");
  assert.deepEqual(requests, [url, url]);
  for (const term of ["BlessPasswordInput", "password input", "password-input"]) {
    await input.fill(term);
    assert.equal(await results.first().getAttribute("href"), prefix + "/components/password-input");
  }

  await input.fill("<no-document>");
  assert.equal(await results.count(), 0);
  assert.equal(await input.getAttribute("aria-activedescendant"), null);
  assert.match(await status.innerText(), prefix ? /Tidak ada hasil/ : /No results/);
  await input.fill("");
  assert.equal(await results.count(), 4);
  assert.equal(await results.first().getAttribute("href"), prefix + "/guide/install");
  await input.fill("button");
  assert.equal(await results.count(), 6);
  assert.ok(await results.evaluateAll((links) => links.every((node) => node.offsetHeight >= 44)));
  await input.press("Shift+Tab");
  const next = dialog.getByRole("button", { name: prefix ? "Berikutnya" : "Next" });
  assert.ok(await next.evaluate((node) => node === document.activeElement));
  await next.press("Enter");
  assert.match(await status.innerText(), /^7–12/);
  await dialog.getByRole("button", { name: prefix ? "Sebelumnya" : "Previous" }).click();
  assert.match(await status.innerText(), /^1–6/);
  await input.press("ArrowUp");
  assert.equal(await input.getAttribute("aria-activedescendant"), await results.last().getAttribute("id"));
  assert.ok(await results.last().evaluate((node) => {
    const rect = node.getBoundingClientRect();
    const list = node.parentElement.getBoundingClientRect();
    return rect.top >= list.top - 1 && rect.bottom <= list.bottom + 1 && rect.bottom <= innerHeight;
  }));
  await input.press("ArrowDown");
  assert.equal(await results.first().getAttribute("aria-selected"), "true");
  await input.dispatchEvent("keydown", { key: "Enter", isComposing: true });
  await dialog.getByRole("button", { name: prefix ? "Tutup" : "Close" }).click();
  await dialog.waitFor({ state: "hidden" });
  const trigger = page.locator(".DocSearch-Button");
  if (prefix) await trigger.tap();
  else await trigger.click();
  await input.waitFor();
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.activeElement.matches(".DocSearch-Button"));
  await page.keyboard.press("Control+k");
  await input.press("Enter");
  await page.waitForURL(base + prefix + "/components/button");
}
