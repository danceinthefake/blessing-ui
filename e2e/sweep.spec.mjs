import { expect, test } from "playwright/test";
import { wanted } from "./only.mjs";
import { blockDocPages, componentPages, contentPages, pageNoise, ready, untranslated } from "./site.mjs";

const all = [
  "/",
  // every guide and design page, read from disk so a moved or added page can't be missed
  "/id/",
  ...["guide", "design", "id/guide", "id/design"].flatMap((dir) => contentPages(dir)),
  ...componentPages({ index: true }),
  ...contentPages("id/components"),
  ...blockDocPages(),
  "/stage-example",
  "/layout-example",
];
const pages = all.filter(wanted);

const missing = untranslated();
if (missing.length) throw new Error(`Missing Indonesian docs: ${missing.join(", ")}`);

const ignore = [
  /favicon/,
  /404 \(Not Found\)/,
  /ERR_NAME_NOT_RESOLVED/,
  /Failed to load resource/,
  /youtube|mozilla\.net|picsum/,
  // WebKit rejects a Cache API call when its page unloads. Our code does not use the Cache API.
  // The YouTube embed of the video page does, and the error shows on the next page.
  /Context is stopped/,
];
// known third-party noise, scoped to a page: ProseMirror throws this in headless WebKit only
// (tiptap issues #4498 / #5118); Chromium and Firefox are clean, real WebKit users are not affected.
const allow = {
  "/components/editor": [/Applying a mismatched transaction/],
};

for (const path of pages) {
  test(path, async ({ page, context }) => {
    // Printing can block every subsequent action in Firefox.
    await context.addInitScript(() => {
      window.print = () => {};
    });
    let errors = await exercise(page, path);
    // Keep the single fresh-tab retry limited to transient module loads.
    if (
      errors.some((message) =>
        /Importing a module script failed|error loading dynamically imported module/.test(message),
      )
    ) {
      await page.close();
      errors = await exercise(await context.newPage(), path);
    }
    const unexpected = errors.filter(
      (message) =>
        !pageNoise(message) &&
        !ignore.some((r) => r.test(message)) &&
        !(allow[path.replace(/^\/id\//, "/")] ?? []).some((r) => r.test(message)),
    );
    expect([...new Set(unexpected)]).toEqual([]);
  });
}

async function exercise(page, path) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
  try {
    const response = await page.goto(path, { waitUntil: "domcontentloaded", timeout: 20000 });
    if (!response?.ok()) throw new Error(`HTTP ${response?.status()}`);
    await ready(page);
    // Allow async demo effects to report errors before and after the interaction.
    await page.waitForTimeout(150);
    const button = page.locator(".demo__preview button").first();
    if (await button.count()) await button.click({ timeout: 1000 }).catch(() => {});
    await page.keyboard.press("Escape");
    await page.waitForTimeout(100);
  } catch (error) {
    errors.push(`navigation: ${error.message}`);
  }
  return errors;
}
