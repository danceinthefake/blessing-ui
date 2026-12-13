// Accessibility sweep: axe-core on every docs page (demo area only), fail on serious/critical.
// Usage: node e2e/axe.mjs [baseUrl]
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { note, wanted } from "./only.mjs";
import { componentPages, contentPages, framePages, ready } from "./site.mjs";

const axeSrc = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const base = process.argv[2] ?? "http://localhost:4173";
// prose pages: the home pages and every guide and design page, read from disk like the sweep
const prose = [
  "/",
  "/id/",
  ...["guide", "design", "id/guide", "id/design"].flatMap((dir) => contentPages(dir)),
];
const frames = new Set(framePages());
const all = [
  ...prose,
  ...componentPages(),
  // block previews render on their own pages; audit those pages
  ...frames,
];
const pages = all.filter(wanted);
process.stdout.write(note(all.length, pages.length));
const browser = await chromium.launch();
// both themes: contrast has to hold in each. Four tabs share the queue; the report is sorted after.
const queue = ["light", "dark"].flatMap((scheme) => pages.map((path) => ({ scheme, path })));
const found = [];
async function worker() {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  // the docs open light on a first visit; "auto" makes them follow the emulated color scheme
  await page.addInitScript(() => localStorage.setItem("starlight-theme", "auto"));
  for (let job; (job = queue.shift());) {
    const { scheme, path } = job;
    await page.emulateMedia({ colorScheme: scheme });
    // external media (video page) may never go network-idle; the DOM is what axe needs
    await page
      .goto(base + path, { waitUntil: "networkidle", timeout: 20000 })
      .catch(() => page.waitForLoadState("domcontentloaded"));
    // a prose page is checked whole; a component page by its demos; a frame by its body
    await ready(page);
    const whole = prose.includes(path);
    const frame = frames.has(path);
    if (!whole && !frame && !(await page.locator(".demo__live").count())) continue;
    // the docs fade a hovered part; park the pointer away from (0,0) and let the fade settle
    await page.mouse.move(1150, 850);
    if (whole) await page.waitForTimeout(500);
    // Expressive Code makes an overflowing code block focusable after a debounced idle callback.
    // Wait for it. If it never comes, axe reports scrollable-region-focusable.
    await page
      .waitForFunction(
        () =>
          [...document.querySelectorAll(".expressive-code pre")].every(
            (pre) => pre.scrollWidth <= pre.clientWidth || pre.hasAttribute("tabindex"),
          ),
        null,
        { timeout: 3000 },
      )
      .catch(() => {});
    await page.addScriptTag({ content: axeSrc });
    const r = await page.evaluate(
      (include) =>
        // eslint-disable-next-line no-undef
        axe.run(
          { include, exclude: [[".bless-watermark"]] },
          { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] },
        ),
      whole ? [[".sl-markdown-content"]] : frame ? [["body"]] : [[".demo__live"]],
    );
    const bad = r.violations.filter((v) => ["serious", "critical"].includes(v.impact));
    if (bad.length) found.push({ scheme, path, bad });
  }
  await page.close();
}
// AXE_TABS=1 checks one page at a time, for a machine with little free memory
await Promise.all(Array.from({ length: Number(process.env.AXE_TABS) || 4 }, worker));

let total = 0;
const seen = new Map();
found.sort((a, b) => a.scheme.localeCompare(b.scheme) || a.path.localeCompare(b.path));
for (const { scheme, path, bad } of found) {
  total += bad.length;
  console.log(`✗ ${path} (${scheme})`);
  for (const v of bad) {
    console.log(
      `   ${v.impact} ${v.id}: ${v.help} — ${v.nodes
        .slice(0, 2)
        .map((n) => n.target.join(" "))
        .join(" | ")}`,
    );
    seen.set(v.id, (seen.get(v.id) ?? 0) + 1);
  }
}
console.log(`\n${pages.length} pages × 2 themes, ${total} serious/critical violations`);
for (const [id, n] of [...seen].sort((a, b) => b[1] - a[1])) console.log(`  ${n}× ${id}`);
await browser.close();
process.exit(total ? 1 : 0);
