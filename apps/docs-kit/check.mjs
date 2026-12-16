import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
page.setDefaultTimeout(10000);
try {
  await page.goto("http://localhost:4301/components/button", { waitUntil: "networkidle" });
  await page.locator(".demo__toggle").first().click();
  await page.locator(".demo__code").first().waitFor({ state: "visible" });
  assert.match(await page.locator(".demo__code code").first().innerText(), /BlessButton/);
  await page.getByRole("button", { name: "Search" }).click();
  await page.getByRole("dialog", { name: "Search" }).getByRole("textbox").fill("Markdown");
  await page
    .getByRole("dialog", { name: "Search" })
    .getByRole("link", { name: "Markdown", exact: true })
    .click();
  await page.waitForURL(/components\/markdown$/);
  await page.locator("h1", { hasText: "Markdown" }).waitFor();
  await page.getByRole("button", { name: "Dark", exact: true }).first().click();
  assert.equal(await page.locator("html.dark").count(), 1);
  await page.goto("http://localhost:4301/guide/conventions", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Change language" }).click();
  await page.getByRole("link", { name: "Bahasa Indonesia" }).click();
  await page.locator("html[lang=id] h1", { hasText: "Konvensi" }).waitFor();
  console.log("behavior passed");
} finally {
  await browser.close();
}
