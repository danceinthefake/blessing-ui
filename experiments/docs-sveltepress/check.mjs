import assert from "node:assert/strict";
import { chromium, firefox, webkit } from "playwright";

for (const engine of [chromium, firefox, webkit]) {
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({
      baseURL: "http://localhost:4299",
      viewport: { width: 1500, height: 900 },
    });
    page.setDefaultTimeout(7000);
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error" || /hydration[_ ](mismatch|failed)/i.test(msg.text()))
        errors.push(msg.text());
    });
    await page.goto("/guide/conventions/", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Language", exact: true }).click();
    await page
      .getByRole("menuitem", { name: /Bahasa Indonesia/ })
      .first()
      .click();
    await page.locator("html[lang=id] h1").filter({ hasText: "Konvensi" }).waitFor();
    await page.goto("/guide/conventions/", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /Search documentation/ }).click();
    await page.locator("input.search-input").fill("Markdown");
    const result = page
      .locator(".result-item")
      .filter({ has: page.locator(".result-url", { hasText: /^\/components\/markdown\/$/ }) })
      .first();
    await result.click();
    await page.waitForURL("**/components/markdown/");
    await page.locator("h1").filter({ hasText: "Markdown" }).waitFor();
    await page.locator("textarea[aria-label=Markdown]").first().fill("# Search navigation");
    await page.getByRole("heading", { name: "Search navigation", exact: true }).waitFor();
    await page.goto("/components/button/", { waitUntil: "networkidle" });
    assert.equal(await page.locator(".example").count(), 3);
    await page.locator(".example summary").first().click();
    assert.match(
      await page.locator(".example details[open] code").first().innerText(),
      /BlessButton/,
    );
    await page.goto("/components/markdown-preview/", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Studio", exact: true }).click();
    await page.locator(".example textarea").first().fill("# Draft\n\n## Chapter\n\nLive editing");
    await page.getByRole("button", { name: "Story", exact: true }).click();
    await page.getByText("Live editing", { exact: true }).first().waitFor();
    assert.deepEqual(errors, []);
    console.log(engine.name(), "passed");
  } finally {
    await browser.close();
  }
}
