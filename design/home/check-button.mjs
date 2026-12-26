import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { expressions } from "../pilot/expression.ts";
import { moods } from "./moods.ts";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
const url = server.resolvedUrls.local[0];
const css = fileURLToPath(new URL("../../packages/svelte/dist/blessing-ui.css", import.meta.url));
try {
  // Keep the real Svelte markup, but leave all preview CSS and event handlers behind.
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.goto(url + "#chapter");
  const button = await page
    .locator(".panels .bless-button--outline")
    .first()
    .evaluate((el) => el.outerHTML);
  await page.route(url + "standalone", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: '<!doctype html><main style="padding:24px">' + button + "</main>",
    }),
  );
  await page.goto(url + "standalone");
  await page.addStyleTag({ path: css });
  await page.evaluate(async () => (window.sample = (await import("/contrast.ts")).sampleContrast));
  const results = [];
  for (const state of ["rest", "focus", "hover", "pressed"]) {
    if (state === "focus") await page.keyboard.press("Tab");
    if (state === "hover") {
      await page.locator("button").blur();
      await page.mouse.move(48, 48);
    }
    if (state === "pressed") await page.mouse.down();
    results.push(...(await measure(page, state)));
  }
  await page.mouse.up();
  assert.equal(results.length, 5832);
  const lowest = new Map();
  for (const sample of results) {
    const key = sample.state + " " + sample.label;
    if (!(lowest.get(key)?.ratio <= sample.ratio)) lowest.set(key, sample);
  }
  for (const [key, s] of lowest)
    console.log(key, s.ratio.toFixed(3), s.ink, s.surface, s.context.join(" "));
  assert.deepEqual(
    [...lowest.values()].filter((s) => s.ratio < s.minimum),
    [],
  );
  for (const touch of [false, true]) await checkTargets(button, touch);
  console.log(results.length, "standalone contrast samples and pointer/touch targets passed");
} finally {
  await browser.close();
  await server.close();
}

async function measure(page, state) {
  const palettes = ["megumi", "utaha", "izumi", "michiru", "eriri", "tomoya"];
  const colors = ["text", "accent", "danger"];
  const surfaces = ["bg", "surface", "surface-2"];
  const contexts = [Object.keys(moods), palettes, expressions, colors, surfaces].reduce(
    (rows, values) => rows.flatMap((row) => values.map((value) => [...row, value])),
    [[]],
  );
  return page.evaluate(
    ({ state, contexts }) => {
      const root = document.documentElement;
      const main = document.querySelector("main");
      const button = main.querySelector("button");
      const selector = {
        rest: ":not(:hover,:focus)",
        focus: ":focus-visible",
        hover: ":hover",
        pressed: ":active",
      }[state];
      return contexts.flatMap((context) => {
        const [theme, palette, expression, color, surface] = context;
        root.dataset.theme = theme;
        root.dataset.palette = palette;
        button.dataset.blessExpression = expression;
        button.classList.remove(
          "bless-button--text",
          "bless-button--accent",
          "bless-button--danger",
        );
        button.classList.add("bless-button--" + color);
        main.style.background = "var(--bless-color-" + surface + ")";
        if (!button.matches(selector)) throw Error("Missing state " + state);
        const readings = window.sample(main);
        if (readings.length !== (state === "focus" ? 3 : 2)) throw Error("Missing sample");
        return readings.map((s) => ({ ...s, state, context }));
      });
    },
    { state, contexts },
  );
}

async function checkTargets(button, hasTouch) {
  const page = await browser.newPage({ hasTouch });
  await page.setContent(button);
  await page.addStyleTag({ path: css });
  const sizes = await page.locator("button").evaluate((el) => {
    el.classList.remove("bless-button--sm", "bless-button--md", "bless-button--lg");
    el.classList.add("bless-button--icon");
    el.querySelector(".bless-skew__inner").textContent = "+";
    return ["sm", "md", "lg"].map((size) => {
      el.classList.add("bless-button--" + size);
      const bounds = [el.offsetWidth, el.offsetHeight];
      el.classList.remove("bless-button--" + size);
      return bounds;
    });
  });
  assert.deepEqual(
    sizes,
    (hasTouch ? [44, 44, 44] : [32, 36, 44]).map((n) => [n, n]),
  );
  await page.close();
}
