import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
page.setDefaultTimeout(10000);
try {
  await page.goto("http://127.0.0.1:4301/components/button", { waitUntil: "networkidle" });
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
  await page.goto("http://127.0.0.1:4301/guide/conventions", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Change language" }).click();
  await page.getByRole("link", { name: "Bahasa Indonesia" }).click();
  await page.locator("html[lang=id] h1", { hasText: "Konvensi" }).waitFor();
  await page.goto("http://127.0.0.1:4301/blocks/news", { waitUntil: "networkidle" });
  const frame = page.locator("iframe.block__frame");
  await page.waitForFunction(() => {
    const node = document.querySelector("iframe.block__frame");
    return node && node.getBoundingClientRect().height >= 400;
  });
  await page.getByRole("button", { name: "Phone", exact: true }).click();
  assert.match(await page.locator(".block__preview").getAttribute("class"), /block__preview--phone/);
  await page.getByRole("button", { name: "Show code", exact: true }).click();
  await page.locator(".block__src").waitFor({ state: "visible" });
  await page.getByRole("tab", { name: "api.ts" }).click();
  await page.locator(".block__src").getByText("mockNewsApi").waitFor();
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy file", exact: true }).click();
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /mockNewsApi/);
  await page.getByRole("button", { name: "Dark", exact: true }).first().click();
  const child = await (await frame.elementHandle()).contentFrame();
  await child.waitForFunction(() => document.documentElement.classList.contains("dark"));
  await page.goto("http://127.0.0.1:4301/blocks/signin", { waitUntil: "networkidle" });
  await page.waitForFunction(() => {
    const node = document.querySelector("iframe.block__frame");
    return node && node.getBoundingClientRect().height >= 700;
  });
  await page.goto("http://127.0.0.1:4301/blocks/article-frame", { waitUntil: "networkidle" });
  await page.locator(".bless-reading__left").getByText(/\d+ min left/).waitFor();
  console.log("behavior passed");
} finally {
  await browser.close();
}
