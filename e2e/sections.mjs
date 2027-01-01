import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { framePages, ready } from "./site.mjs";

export async function checkSections(browser, base) {
  checkBlockEditions();
  const page = await browser.newPage({
    viewport: { width: 320, height: 640 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  try {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", { value: undefined });
    });
    await page.goto(base + "/id/guide/palettes");
    await ready(page);
    await page.locator(".demo__toggle").first().press("Enter");
    await page.locator(".demo__code pre").first().waitFor();
    await fits(page, ".reading > table", ".demo__code pre");
    const palette = page.locator(".bless-palette").first();
    const summary = palette.locator("summary");
    const marker = () => summary.evaluate((el) => {
      const style = getComputedStyle(el);
      return [style.display, style.listStyleType];
    });
    assert.deepEqual(await marker(), ["list-item", "disclosure-closed"]);
    await summary.press("Enter");
    assert.deepEqual(await marker(), ["list-item", "disclosure-open"]);
    await targets(page, ".bless-palette summary, .bless-palette__swatch, .demo__toggle");
    const utaha = palette.getByRole("button", { name: "Utaha" });
    await utaha.press("Enter");
    assert.match(await summary.innerText(), /Utaha/);
    await summary.press("Enter");
    await palette.getByRole("button", { name: "Megumi" }).press("Escape");
    assert.equal(await summary.evaluate((el) => el === document.activeElement), true);
    assert.equal(await palette.locator('[aria-pressed="true"]').getAttribute("aria-label"), "Utaha");

    await page.goto(base + "/id/design/");
    await ready(page);
    await page.locator(".VPNavBarHamburger").press("Enter");
    await page.locator(".guide-menu summary").press("Enter");
    const brand = page.locator('.guide-menu a[href="/id/design/brand"]');
    await targets(page, ".guide-menu a");
    await brand.press("Enter");
    await page.waitForURL("**/id/design/brand");
    await fits(page, ".reading > table");

    await checkBlocks(page, base, true);
    await checkBlocks(page, base, false);
    await page.goto(base + "/id/blocks/states");
    await ready(page);
    const preview = page.frameLocator(".block__frame");
    await preview.getByRole("button", { name: "Muat ulang proyek" }).press("Enter");
    await preview.getByText("Fields Chronicle").waitFor();
    await page.goto(base + "/id/blocks/site");
    await page.locator(".block__open").press("Enter");
    await page.waitForURL("**/id/blocks/site-full");
    await ready(page);
    assert.equal(await page.locator(".site-docs-link a").getAttribute("href"), "/id/blocks/");
  } finally {
    await page.close();
  }
}

function checkBlockEditions() {
  for (const path of framePages()) {
    const slug = path.slice("/blocks/".length, -"-frame".length);
    const source = `/block-src/${slug}.json`;
    assert.ok(JSON.parse(readFileSync("apps/docs/dist" + source, "utf8"))["index.svelte"]);
    for (const prefix of ["", "/id"]) {
      const root = "apps/docs/dist" + prefix;
      const guide = readFileSync(`${root}/blocks/${slug}.html`, "utf8");
      const target = slug === "site" ? 'href="' + prefix + '/blocks/site-full"' : 'src="' + prefix + path + '"';
      assert.ok(guide.includes(target), path);
      assert.ok(guide.includes(`data-source="${source}"`), path);
      const frame = readFileSync(root + path + ".html", "utf8");
      const local = prefix && slug !== "states" ? "id/examples/" : "";
      assert.ok(frame.includes(`data-island="${local}blocks/${slug}/index.svelte"`), path);
    }
  }
}

async function checkBlocks(page, base, id) {
  const root = id ? "/id/blocks/" : "/blocks/";
  const other = id ? "/blocks/" : "/id/blocks/";
  const term = id ? "persetujuan" : "approval flow";
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(base + root);
  await ready(page);
  const catalog = page.locator(".component-index");
  const search = catalog.locator("input");
  const status = catalog.locator("[role=status]");
  await search.fill("unmatched-term");
  await status.getByText(id ? /Tidak ada hasil/ : /No matches/).waitFor();
  await catalog.locator("button").tap();
  assert.equal(await status.textContent(), id ? "48 blok" : "48 blocks");
  await catalog.locator("select").selectOption("Work");
  await search.fill(term);
  const matches = await status.textContent();
  // The filtered catalog must be ready even if the site module hasn't loaded.
  await page.route("**/behavior.js", (route) => route.fulfill({ contentType: "text/javascript", body: "" }), { times: 1 });
  await page.reload();
  await ready(page);
  assert.equal(await status.textContent(), matches);
  assert.equal(await search.inputValue(), term);
  assert.equal(await catalog.locator("select").inputValue(), "Work");
  const link = page.locator("[data-language-link]").first();
  const alternate = new URL(await link.getAttribute("href"), base);
  assert.equal(alternate.pathname, other);
  assert.equal(alternate.searchParams.get("q"), term);
  assert.equal(alternate.searchParams.get("group"), "Work");
  await page.goto(alternate.href);
  await ready(page);
  await catalog.locator(`a[href="${other}timesheet"]`).waitFor();
  await page.goBack();
  await ready(page);
  await catalog.locator(`a[href="${root}timesheet"]`).press("Enter");
  await page.waitForURL("**" + root + "timesheet");
  await ready(page);
  assert.equal(await link.getAttribute("href"), other + "timesheet");
  assert.equal(await page.locator(".block-links a").first().getAttribute("href"), root);
  await page.locator("h2#into-your-app").waitFor();
  await checkSource(page, id);
  await page.setViewportSize({ width: 1366, height: 840 });
  const frame = page.locator(".block__frame");
  const sheet = page.frameLocator(".block__frame");
  await sheet.getByRole("button", { name: id ? "Kirim catatan minggu ini" : "Send the week" }).press("Enter");
  await sheet.getByText("Bayu Nugroho", { exact: true }).first().waitFor();
  assert.ok(await sheet.getByRole("button", { name: id ? "Terkirim untuk persetujuan" : "Sent for approval" }).isDisabled());
  const desktop = await frame.boundingBox();
  await page.locator('[data-width="phone"]').press("Enter");
  assert.ok((await frame.boundingBox()).width < desktop.width);
  await page.locator('[data-width="desktop"]').press("Enter");
  assert.equal((await frame.boundingBox()).width, desktop.width);
}

async function checkSource(page, id) {
  const toggle = page.locator(".block__toggle");
  await toggle.tap();
  assert.equal(await toggle.textContent(), id ? "Tutup kode" : "Hide code");
  assert.equal(await toggle.getAttribute("aria-expanded"), "true");
  await targets(page, ".block__tabs button, .block__tabs select, .block-links a");
  const select = page.locator(".block__tabs select");
  const status = page.locator(".block__code [role=status]");
  await page.route("**/block-src/timesheet.json", (route) => route.abort(), { times: 1 });
  await select.selectOption("api.ts");
  await status.getByText(id ? /Berkas gagal dimuat/ : /Could not load/).waitFor();
  assert.equal(await select.inputValue(), "index.svelte");
  await select.selectOption("api.ts");
  await status.getByText(/^api.ts$/).waitFor();
  await fits(page, ".block__src", ".block__tabs");
  const fallback = page.locator(".block textarea");
  await page.locator('[data-copy="file"]').press("Enter");
  await page.getByRole("button", { name: id ? "Pilih berkas" : "Select file", exact: true }).press("Enter");
  await fallback.waitFor();
  assert.equal(await fallback.inputValue(), await page.locator(".block__src code").textContent());
  assert.ok(await fallback.evaluate((el) => el === document.activeElement));
  await page.locator('[data-copy="all"]').press("Enter");
  await page.getByRole("button", { name: id ? "Pilih semua" : "Select all", exact: true }).press("Enter");
  assert.match(await fallback.inputValue(), /useTimesheet\.svelte\.ts/);
}

async function fits(page, ...selectors) {
  const measurements = await page.evaluate(
    (parts) => parts.map((part) => {
      const visible = [...document.querySelectorAll(part)].filter((el) => el.clientWidth);
      return { part, widths: visible.map((el) => el.scrollWidth - el.clientWidth) };
    }),
    ["html", ...selectors],
  );
  for (const { part, widths } of measurements) {
    assert.ok(widths.length, "Expected visible " + part);
    assert.ok(Math.max(...widths) <= 1, part + " overflow " + widths);
  }
}

async function targets(page, selector) {
  const sizes = await page.locator(selector).evaluateAll((nodes) =>
    nodes.map((el) => Math.min(el.offsetWidth, el.offsetHeight)),
  );
  assert.ok(sizes.length && Math.min(...sizes) >= 44, selector + " targets " + sizes);
}
