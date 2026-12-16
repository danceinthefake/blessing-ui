import assert from "node:assert/strict";
import { chromium, firefox, webkit } from "playwright";

const baseURL = "http://localhost:4296";
for (const [route, heading] of Object.entries({
  "/components/button": "Button",
  "/components/markdown": "Markdown",
  "/components/markdown-preview": "Markdown Preview",
  "/guide/conventions": "Conventions",
  "/id/guide/conventions": "Konvensi",
})) {
  const response = await fetch(baseURL + route);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.ok(html.includes(`<html lang="${route.startsWith("/id/") ? "id" : "en"}">`));
  assert.ok(html.includes(`<h1>${heading}</h1>`));
  assert.ok(html.includes(`<title>${heading} · Blessing UI</title>`));
  if (route.startsWith("/components/")) {
    assert.ok(
      html.includes("<table") &&
        html.includes(route === "/components/markdown" ? "bless-markdown" : "bless-button"),
    );
  }
}

for (const engine of [chromium, firefox, webkit]) {
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({ baseURL, viewport: { width: 390, height: 844 } });
    page.setDefaultTimeout(6000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" || /hydration/i.test(message.text()))
        errors.push(message.text());
    });
    await page.goto("/components/button");
    assert.equal(await page.locator(".example").count(), 3);
    await page.locator("summary").first().click();
    assert.match(await page.locator("details[open] code").innerText(), /import.*BlessButton/);
    await page.getByRole("link", { name: "Markdown Preview" }).click();
    await page.getByRole("button", { name: "Studio", exact: true }).click();
    await page.getByRole("textbox").fill("# Test draft\n\n## First\n\nHello");
    await page.getByRole("button", { name: "Story", exact: true }).click();
    await page.getByText("Hello", { exact: true }).waitFor();
    assert.equal(await page.getByRole("article").count(), 2);
    await page.getByRole("link", { name: "Konvensi" }).click();
    await page.locator("html[lang=id] main[lang=id] #care").waitFor();
    await page.getByRole("link", { name: "Conventions", exact: true }).click();
    await page.locator("html[lang=en] main[lang=en] h1").waitFor();
    assert.deepEqual(errors, []);
    console.log(engine.name(), "passed");
  } finally {
    await browser.close();
  }
}
