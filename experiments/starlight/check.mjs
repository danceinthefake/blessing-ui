import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { chromium, firefox, webkit } from "playwright";

const [baseline, candidate] = process.argv.slice(2);
if (!baseline || !candidate) throw new Error("Pass the original and candidate dist directories");
const original = inspect(baseline);
const updated = inspect(candidate);
assert.deepEqual(updated.routes, original.routes);
for (const build of [original, updated]) {
  const { routes, ...stats } = build;
  console.log(routes.length, "HTML files", stats);
}
assert.equal(updated.largeInlineStyles, 0, "Pages exceeding 100 KiB of inline CSS");
for (const engine of [chromium, firefox, webkit]) {
  const browser = await engine.launch();
  try {
    await staticControls(browser);
    await interactiveControls(browser);
    console.log(engine.name(), "passed");
  } finally {
    await browser.close();
  }
}

function inspect(dist) {
  const routes = readdirSync(dist, { recursive: true })
    .filter((file) => file.endsWith(".html"))
    .sort();
  let bytes = 0,
    gzipBytes = 0,
    indonesian = 0,
    largeInlineStyles = 0;
  for (const route of routes) {
    const html = readFileSync(join(dist, route), "utf8");
    assert.ok(html.length > 0);
    bytes += Buffer.byteLength(html);
    gzipBytes += gzipSync(html, { level: 6 }).length;
    const cssBytes = Array.from(html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g), (m) =>
      Buffer.byteLength(m[1]),
    ).reduce((a, b) => a + b, 0);
    if (cssBytes > 100 * 1024) largeInlineStyles++;
    if (!route.startsWith("id/")) continue;
    indonesian++;
    if (dist !== candidate) continue;
    assert.match(html, /<html\b[^>]* lang="id"/, route);
    assert.match(html, /<main\b[^>]* lang="id"/, route);
  }
  assert.ok(indonesian > 0);
  return { routes, bytes, gzipBytes, indonesian, largeInlineStyles };
}

async function staticControls(browser) {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    baseURL: "http://localhost:4298",
  });
  page.setDefaultTimeout(7000);
  await page.goto("/components/button/");
  await page.locator(".demo__live button.bless-button").first().waitFor();
  assert.match(
    await page.locator(".demo__code code").first().textContent(),
    /import \{ BlessButton \} from "blessing-ui"/,
  );
  await page.goto("/components/markdown/");
  await page.locator(".demo__live textarea").waitFor();
  await page.locator(".demo__live .bless-markdown").first().waitFor();
  await page.close();
}

async function interactiveControls(browser) {
  const page = await browser.newPage({ baseURL: "http://localhost:4298" });
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (/hydration[_ ](mismatch|failed)/i.test(msg.text())) errors.push(msg.text());
  });
  await page.goto("/components/markdown/", { waitUntil: "networkidle" });
  await page.locator(".demo__live textarea").fill("# Edited document");
  await page.getByRole("heading", { name: "Edited document", exact: true }).waitFor();
  await page.locator(".theme-bar").getByText("dark", { exact: true }).click();
  await page.goto("/components/accordion/", { waitUntil: "networkidle" });
  await page.locator('html[data-theme="dark"]').waitFor();
  const accordion = page.locator(".demo__live summary").filter({ hasText: "When does it air?" });
  await accordion.click();
  await page
    .locator(".demo__live details[open]")
    .filter({ hasText: "Thursdays at 24:00" })
    .waitFor();
  for (const path of ["/guide/theme-maker/", "/id/guide/theme-maker/"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    await page.locator("main input").first().waitFor({ state: "attached" });
  }
  assert.deepEqual(errors, []);
  await page.close();
}
