// Compare two VitePress sites using the same Chromium, fonts, viewport and saved mood.
// Run with the v0.14 preview first and the candidate preview second. E2E_ONLY narrows the routes.
import { chromium } from "playwright";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";
import { blockDocPages, componentPages, contentPages, ready } from "./site.mjs";
import { wanted } from "./only.mjs";

const [reference, candidate, out = "parity-out"] = process.argv
  .slice(2)
  .filter((a) => !a.startsWith("--"));
if (!candidate) throw new Error("usage: node e2e/parity.mjs referenceURL candidateURL [directory]");
const routes = [
  "/",
  "/id/",
  "/components/",
  "/blocks/",
  "/stage-example",
  "/layout-example",
  "/og",
  ...["guide", "design", "id/guide", "id/design"].flatMap((dir) => contentPages(dir)),
  ...blockDocPages().filter((p) => p !== "/blocks/"),
  ...componentPages(),
].filter(wanted);
const browser = await chromium.launch();
const report = join(out, "report.json");
const results =
  process.argv.includes("--resume") && existsSync(report)
    ? JSON.parse(readFileSync(report, "utf8")).filter((row) => !row.error)
    : [];
const done = new Set(results.map((row) => row.key));
mkdirSync(out, { recursive: true });
try {
  for (const width of [1280, 390]) {
    for (const scheme of ["light", "dark"]) {
      const queue = [...routes];
      await Promise.all(
        Array.from({ length: Number(process.env.VISUAL_WORKERS) || 2 }, async () => {
          const context = await browser.newContext({
            viewport: { width, height: 900 },
            colorScheme: scheme,
            reducedMotion: "reduce",
          });
          await context.addInitScript((mood) => {
            localStorage.setItem("bless-theme", mood);
            localStorage.setItem("vitepress-theme-appearance", mood);
          }, scheme);
          let pages = [];
          let visits = 0;
          for (let route; (route = queue.shift());) {
            const key = width + "-" + scheme + route.replaceAll("/", "_");
            if (done.has(key)) continue;
            if (visits++ % 32 === 0) {
              await Promise.all(pages.map((page) => page.close()));
              pages = await Promise.all([context.newPage(), context.newPage()]);
            }
            try {
              const [a, b] = await Promise.all(
                pages.map((page, i) =>
                  capture(page, i ? candidate : reference, route, !!i, scheme),
                ),
              );
              const changed = compare(a, b);
              results.push({ key, ...changed });
              if (changed.width || changed.pixels || changed.height || changed.demos.length) {
                console.log(key, JSON.stringify(changed));
                if (
                  process.env.PARITY_IMAGES === "all" ||
                  changed.demos.length ||
                  !route.startsWith("/components/")
                ) {
                  writeFileSync(join(out, key + ".before.png"), a.image);
                  writeFileSync(join(out, key + ".after.png"), b.image);
                }
              }
            } catch (error) {
              console.error(key, error.message);
              results.push({ key, error: error.message });
              process.exitCode = 1;
            }
            if (results.length % 20 === 0) writeFileSync(report, JSON.stringify(results, null, 2));
          }
          await context.close();
        }),
      );
      writeFileSync(report, JSON.stringify(results, null, 2));
      console.log(width, scheme, routes.length, "routes compared");
    }
  }
} finally {
  await browser.close();
}
if (
  process.argv.includes("--fail-on-change") &&
  results.some((r) => r.width || r.pixels || r.height || r.demos?.length)
)
  process.exitCode = 1;

async function capture(page, base, route, isCandidate, scheme) {
  const response = await page.goto(base + route, { waitUntil: "domcontentloaded" });
  if (!response?.ok()) throw new Error(base + route + " " + response?.status());
  if (isCandidate) await ready(page);
  // The sample server and the editor finish after their components have mounted.
  if (route === "/components/data-table") {
    await page.locator(".demo__preview small").filter({ hasText: "5 in the DOM" }).waitFor();
  }
  if (route === "/components/editor") {
    await page.locator(".demo__preview .ProseMirror").first().waitFor();
  }
  if (route.startsWith("/blocks/") && route !== "/blocks/") {
    await page.waitForLoadState("load");
    // Preview data arrives asynchronously, including the dashboard chart.
    await page.waitForTimeout(600);
  }
  await page.evaluate(async () => {
    for (const image of document.images) image.loading = "eager";
    await document.fonts.ready;
    await Promise.all([...document.images].map((image) => image.decode().catch(() => {})));
  });
  await page.waitForFunction(
    (dark) => document.documentElement.classList.contains("dark") === dark,
    scheme === "dark",
    { timeout: 4000 },
  );
  const boxes = await page.locator(".demo__preview").evaluateAll((els) =>
    els.map((el) => {
      const r = el.getBoundingClientRect();
      return [r.x, r.y + scrollY, r.width, r.height].map(Math.round);
    }),
  );
  return {
    boxes,
    image: await page.screenshot({
      fullPage: true,
      animations: "disabled",
      caret: "hide",
      timeout: 15000,
    }),
  };
}

function compare(a, b) {
  if (a.image.equals(b.image)) return { pixels: 0, height: 0, demos: [] };
  const [x, y] = [a, b].map((s) => PNG.sync.read(s.image));
  const height = y.height - x.height;
  const width = y.width - x.width;
  const pixels = !width
    ? pixelmatch(
        x.data.subarray(0, 4 * x.width * Math.min(x.height, y.height)),
        y.data.subarray(0, 4 * y.width * Math.min(x.height, y.height)),
        null,
        x.width,
        Math.min(x.height, y.height),
        { threshold: 0.1 },
      )
    : null;
  const demos = [];
  for (let i = 0; i < Math.max(a.boxes.length, b.boxes.length); i++) {
    const before = a.boxes[i],
      after = b.boxes[i];
    if (!before || !after || before[2] !== after[2] || before[3] !== after[3]) {
      demos.push({ i, before, after });
      continue;
    }
    const [, , w, h] = before;
    if (!w || !h) continue;
    if (
      before[0] < 0 ||
      before[1] < 0 ||
      after[0] < 0 ||
      after[1] < 0 ||
      before[0] + w > x.width ||
      after[0] + w > y.width ||
      before[1] + h > x.height ||
      after[1] + h > y.height
    ) {
      demos.push({ i, before, after, clipped: true });
      continue;
    }
    const crop = (img, [left, top]) => {
      const buf = new PNG({ width: w, height: h });
      PNG.bitblt(img, buf, left, top, w, h, 0, 0);
      return buf.data;
    };
    const n = pixelmatch(crop(x, before), crop(y, after), null, w, h, { threshold: 0.1 });
    if (n > 4) demos.push({ i, pixels: n });
  }
  return { height, width, pixels, demos };
}
