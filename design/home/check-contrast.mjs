import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { start } from "./serve.mjs";
import { moods } from "./moods.ts";

const server = await start();
const browser = await chromium.launch();
const page = await browser.newPage({
  reducedMotion: "reduce",
  viewport: { width: 1280, height: 900 },
});
const pairs = new Map(),
  lowest = new Map(),
  errors = [];
let cases = 0;
try {
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => errors.push(e.message));
  for (const route of ["chapter", "timesheet", "correction"]) {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(server.resolvedUrls.local[0] + "#" + route);
    await page.locator(route === "chapter" ? ".chapter" : ".sheet").waitFor();
    await page.evaluate(
      async () => (window.sample = (await import("/contrast.ts")).sampleContrast),
    );
    await page.keyboard.press("Tab");
    await page.mouse.move(0, 0);
    for (const width of [260, 460]) {
      await page.getByLabel("Panel width").selectOption(width + "px");
      for (const mood of Object.keys(moods)) {
        await page.getByLabel("Mood").selectOption(mood);
        for (let i = 0; i < 6; i++) {
          await page.getByLabel("Palette").selectOption({ index: i });
          for (const mode of ["continuity", "composition", "dialogue", "narration"]) {
            await page.locator(".expression").selectOption(mode);
            const result = await page.evaluate(async (width) => {
              const root = document.querySelector(".panels");
              await Promise.all(
                root.getAnimations({ subtree: true }).map((a) => a.finished.catch(() => {})),
              );
              const targets = root.querySelectorAll("button,select,textarea,[tabindex='0']");
              const samples = window.sample(root).filter((s) => s.label !== "Keyboard focus");
              for (const target of targets) {
                target.focus({ preventScroll: true });
                const focus = window.sample(root).find((s) => s.label === "Keyboard focus");
                if (!focus) throw Error("Missing focus " + target.outerHTML.slice(0, 80));
                samples.push({
                  ...focus,
                  label: "Focus " + (target.classList[0] || target.tagName),
                });
              }
              return {
                samples,
                palette: document.documentElement.dataset.palette,
                layout: [...root.children].every(
                  (el) =>
                    el.getBoundingClientRect().width === width && el.scrollWidth <= el.clientWidth,
                ),
              };
            }, width);
            const context = [route, width, mood, result.palette, mode];
            if (!result.layout) errors.push(context);
            for (const sample of result.samples) {
              const key = route + " " + sample.label;
              if (!(lowest.get(key)?.ratio <= sample.ratio))
                lowest.set(key, { ...sample, context });
              pairs.set(sample.ink + " " + sample.surface, sample.ratio);
            }
            cases++;
          }
        }
      }
    }
    if (route !== "correction") await inspect(route);
  }
  if (process.env.SHOW_COLORS) console.log(JSON.stringify([...pairs.keys()]));
  for (const [key, s] of lowest)
    console.log(key, s.ratio.toFixed(3), s.ink, s.surface, s.context.slice(2).join(" "));
  const failures = [...lowest.values()].filter((s) => s.ratio < s.minimum);
  assert.equal(cases, 432);
  assert.deepEqual(errors, []);
  assert.deepEqual(failures, []);
  console.log(cases, "block layouts passed with", pairs.size, "distinct sampled pairs");
} finally {
  await browser.close();
  await server.close();
}

async function inspect(route) {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  const inspector = page.locator(".contrast");
  const summary = inspector.locator("summary");
  await summary.press("Enter");
  await inspector.getByText("Secondary action edge").waitFor();
  await page.getByLabel("Mood").selectOption("golden");
  await page.getByLabel("Palette").selectOption({ index: 0 });
  await page.locator(".expression").selectOption("continuity");
  const edge = inspector.getByRole("listitem").filter({ hasText: "Secondary action edge" });
  await edge.getByText("Meets 3:1").waitFor();
  const ratio = await page.evaluate(
    () =>
      window
        .sample(document.querySelector(".panels"))
        .find((s) => s.label === "Secondary action edge").ratio,
  );
  await edge.getByText(ratio.toFixed(2) + ":1", { exact: true }).waitFor();
  await summary.press("Tab");
  await inspector.getByText("Keyboard focus", { exact: true }).waitFor();
  const issues = await page.evaluate(async () =>
    (await window.axe.run()).violations.map((v) => [
      v.id,
      v.nodes[0].target,
      v.nodes[0].failureSummary,
    ]),
  );
  assert.deepEqual(issues, []);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.getByRole("button", { name: "Structure only" }).click();
  await inspector.getByText(/Turn off Structure/).waitFor();
  await page.getByRole("button", { name: "Structure only" }).click();
  await page.locator(".panels .bless-button").first().press("Enter");
  await inspector.getByText("Secondary action edge").waitFor({ state: "hidden" });
  await inspector
    .getByText(route === "chapter" ? "Primary action" : "Review again", { exact: true })
    .waitFor();
}
