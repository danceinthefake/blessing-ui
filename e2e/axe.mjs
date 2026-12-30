// Check documentation content, component demos and block previews for serious or critical issues.
// Usage: node e2e/axe.mjs [baseUrl]
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { note, wanted } from "./only.mjs";
import { blockDocPages, componentPages, contentPages, framePages, ready } from "./site.mjs";

const axeSrc = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const base = process.argv[2] ?? "http://localhost:4173";
// Check each block's instructions separately from its interactive frame.
const prose = new Set([
  "/",
  "/id/",
  ...[...blockDocPages(), ...contentPages("id/blocks")].filter(
    (path) => !path.endsWith("-frame") && !path.endsWith("/site-full"),
  ),
  "/components/",
  "/id/components/",
  ...["guide", "design", "id/guide", "id/design"].flatMap((dir) => contentPages(dir)),
]);
const frames = new Set(framePages().flatMap((page) => [page, "/id" + page]));
const all = [
  ...prose,
  ...componentPages(),
  ...contentPages("id/components", { index: false }),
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
  const context = await browser.newContext({ viewport: { width: 1200, height: 900 } });
  await context.addInitScript(() => {
    if (location.origin === "null") return;
    const mood = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    localStorage.setItem("bless-theme", mood);
    localStorage.setItem("vitepress-theme-appearance", mood);
  });
  let page = await context.newPage();
  let visits = 0;
  for (let job; (job = queue.shift());) {
    if (visits++ === 16) {
      await page.close();
      page = await context.newPage();
      visits = 1;
    }
    const { scheme, path } = job;
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto(base + path, { waitUntil: "domcontentloaded", timeout: 20000 });
    // a prose page is checked whole; a component page by its demos; a frame by its body
    await ready(page);
    const whole = prose.has(path);
    const frame = frames.has(path);
    if (!whole && !frame && !(await page.locator(".demo__preview").count())) continue;
    // the docs fade a hovered part; park the pointer away from (0,0) and let the fade settle
    await page.mouse.move(1150, 850);
    if (whole || frame) await page.waitForTimeout(500);
    // Staggered rows start transparent. Measure the text after the entry animation
    // has finished, without waiting for looping indicators or long media playback.
    await page.evaluate(async () => {
      await document.fonts.ready;
      const entering = document.getAnimations().filter((animation) => {
        const end = animation.effect?.getComputedTiming().endTime;
        return animation.playState === "running" && end <= 2000;
      });
      await Promise.allSettled(entering.map((animation) => animation.finished));
    });
    await page.addScriptTag({ content: axeSrc });
    const r = await page.evaluate(
      (include) =>
        // eslint-disable-next-line no-undef
        axe.run(
          { include, exclude: [[".bless-watermark"]] },
          {
            runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"],
            resultTypes: ["violations"],
          },
        ),
      whole ? [[".VPContent"]] : frame ? [[".block-frame"]] : [[".demo__preview"]],
    );
    const bad = r.violations.filter((v) => ["serious", "critical"].includes(v.impact));
    if (bad.length) found.push({ scheme, path, bad });
  }
  await context.close();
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
