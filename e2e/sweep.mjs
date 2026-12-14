// Cross-browser sweep: open every docs page in each browser, fail on page errors / console errors.
// Usage: node e2e/sweep.mjs [chromium,firefox,webkit] [baseUrl]
import { chromium, firefox, webkit } from "playwright";
import { note, wanted } from "./only.mjs";
import { blockDocPages, componentPages, contentPages, ready, untranslated } from "./site.mjs";

const want = (process.argv[2] ?? "chromium,firefox,webkit").split(",");
const base = process.argv[3] ?? "http://localhost:4173";
const all = [
  "/",
  // every guide and design page, read from disk so a moved or added page can't be missed
  "/id/",
  ...["guide", "design", "id/guide", "id/design"].flatMap((dir) => contentPages(dir)),
  ...componentPages({ index: true }),
  ...blockDocPages(),
  "/stage-example/",
  "/layout-example/",
];
const pages = all.filter(wanted);
process.stdout.write(note(all.length, pages.length));
// every guide and design page has its Indonesian page: a new English page cannot skip it
const missing = untranslated();
if (missing.length) {
  console.error(`✗ no Indonesian page under apps/docs for: ${missing.join(", ")}`);
  process.exit(1);
}
const ignore = [
  /favicon/,
  /404 \(Not Found\)/,
  /ERR_NAME_NOT_RESOLVED/,
  /Failed to load resource/,
  /youtube|mozilla\.net|picsum/,
];
// known third-party noise, scoped to a page: ProseMirror throws this in headless WebKit only
// (tiptap issues #4498 / #5118); Chromium and Firefox are clean, real WebKit users are not affected.
const allow = {
  "/components/editor/": [/Applying a mismatched transaction/],
  // Starlight can paint the header after the server HTML. The mismatch is not a Blessing component.
  "/": [/Hydration completed but contains mismatches/],
  "/id/": [/Hydration completed but contains mismatches/],
};
const engines = { chromium, firefox, webkit };
let failed = 0;

for (const name of want) {
  let browser;
  try {
    browser = await engines[name].launch();
  } catch (e) {
    console.log(`## ${name}: cannot launch (${e.message.split("\n")[0]}) — skipped`);
    continue;
  }
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 } });
  // a demo button can call print(); the print dialog of Firefox blocks every later page
  await ctx.addInitScript(() => (window.print = () => {}));
  let page = await ctx.newPage();
  const errors = [];
  const watch = (p) => {
    p.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
    p.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text()}`));
  };
  watch(page);
  let bad = 0;
  for (const path of pages) {
    for (let attempt = 0; attempt < 2; attempt++) {
      errors.length = 0;
      try {
        // media/iframe demos (podcast, video) can keep WebKit from reaching networkidle;
        // fall back to load if the page itself arrived, still failing on real load errors
        await page
          .goto(base + path, { waitUntil: "networkidle", timeout: 20000 })
          .catch(async (e) => {
            if (!/Timeout/.test(e.message)) throw e;
            await page.waitForLoadState("load", { timeout: 5000 });
          });
        await ready(page);
        await page.waitForTimeout(150);
        // exercise: click the first demo button if any, press Escape
        const btn = page.locator(".demo__live button").first();
        if (await btn.count()) await btn.click({ timeout: 1000 }).catch(() => {});
        await page.keyboard.press("Escape").catch(() => {});
        await page.waitForTimeout(100);
      } catch (e) {
        errors.push(`navigation: ${e.message.split("\n")[0]}`);
      }
      // WebKit and Firefox can fail a module import after many visits. Open a new tab and load the
      // page again. A second failure counts.
      const importFailed =
        /Importing a module script failed|error loading dynamically imported module/;
      if (!errors.some((e) => importFailed.test(e)) || attempt === 1) break;
      await page.close().catch(() => {});
      page = await ctx.newPage();
      watch(page);
    }
    const real = errors.filter(
      (e) => !ignore.some((r) => r.test(e)) && !(allow[path] ?? []).some((r) => r.test(e)),
    );
    if (real.length) {
      bad++;
      console.log(`  ✗ ${name} ${path}\n    ${[...new Set(real)].slice(0, 4).join("\n    ")}`);
    }
  }
  console.log(`## ${name}: ${pages.length - bad}/${pages.length} pages clean`);
  failed += bad;
  await browser.close();
}
process.exit(failed ? 1 : 0);
