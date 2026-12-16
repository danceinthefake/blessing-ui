import assert from "node:assert/strict";
import { chromium, firefox, webkit } from "playwright";

const searchFailures = [];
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
    await page.goto("/guide/conventions", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Language", exact: true }).click();
    await page
      .getByRole("menuitem", { name: /Bahasa Indonesia/ })
      .first()
      .click();
    await page.locator("html[lang=id] h1").filter({ hasText: "Konvensi" }).waitFor();
    await page.goto("/guide/conventions", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /Search documentation/ }).click();
    await page.locator("input.search-input").fill("Markdown");
    const result = page.locator(".result-item", { hasText: "/components/markdown.html" }).first();
    await result.waitFor();
    await result.click();
    try {
      await page.waitForURL(/\/components\/markdown(?:\.html)?$/, { timeout: 3000 });
    } catch (error) {
      errors.push("search stayed on " + page.url() + ": " + error.message.split("\n")[0]);
    }
    await page.goto("/components/button", { waitUntil: "networkidle" });
    assert.equal(await page.locator(".example").count(), 3);
    await page.locator(".example summary").first().click();
    assert.match(
      await page.locator(".example details[open] code").first().innerText(),
      /BlessButton/,
    );
    await page.goto("/components/markdown-preview", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Studio", exact: true }).click();
    await page.locator(".example textarea").first().fill("# Draft\n\n## Chapter\n\nLive editing");
    await page.getByRole("button", { name: "Story", exact: true }).click();
    await page.getByText("Live editing", { exact: true }).first().waitFor();
    const searchNotes = errors.filter((message) => message.startsWith("search stayed on "));
    const unexpected = errors.filter(
      (message) =>
        !searchNotes.includes(message) &&
        !(searchNotes.length && message.includes("navigation_route_missing")),
    );
    assert.deepEqual(unexpected, []);
    if (searchNotes.length) searchFailures.push(engine.name());
    console.log(engine.name(), searchNotes.length ? "search navigation failed" : "passed");
  } finally {
    await browser.close();
  }
}
if (searchFailures.length) {
  console.error(
    "Search results use .html URLs. The SvelteKit router rejects them. Failed: " +
      searchFailures.join(", "),
  );
  process.exitCode = 1;
}
