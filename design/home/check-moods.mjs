import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { moods } from "./moods.ts";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
const page = await browser.newPage({ colorScheme: "dark", reducedMotion: "reduce" });
const errors = [];
const samples = new Map();
const widths = [320, 390, 820, 960, 1120, 1280];
try {
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(server.resolvedUrls.local[0] + "#b");
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  await page.getByRole("button", { name: "Send for review" }).click();
  const retry = await page.getByRole("button", { name: "Retry delivery" }).elementHandle();
  for (const mood of Object.keys(moods)) {
    await page.getByLabel("Mood").selectOption(mood);
    assert.equal(await page.locator("html").getAttribute("data-theme"), mood);
    for (const [index, width] of widths.entries()) {
      await page.setViewportSize({ width, height: 900 });
      await page.getByLabel("Palette").selectOption({ index });
      for (const expression of ["continuity", "composition", "dialogue", "narration"]) {
        await page.locator(".settings select").selectOption(expression);
        assert.equal(
          await page.locator(".example").getAttribute("data-bless-expression"),
          expression,
        );
        assert(
          await retry.evaluate((el) => el.isConnected && el.textContent.includes("Retry delivery")),
        );
        for (const [label, fg, bg] of await page.evaluate(readColors)) {
          const ratio = contrast(fg, bg);
          samples.set([label, fg, bg].join(" "), ratio);
        }
      }
      await page.keyboard.press("Tab");
      await page.locator(".intro .primary").focus();
      const [focus] = await page.evaluate(readColors, true);
      samples.set(focus.join(" "), contrast(focus[1], focus[2]));
      await scan(mood, index);
    }
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.getByLabel("Palette").selectOption({ index: 0 });
    for (const route of [
      "a",
      "c",
      "explore",
      "components",
      "blocks",
      "excerpt",
      "playground",
      "project",
      "b",
    ]) {
      await page.evaluate((route) => (location.hash = route), route);
      await page.waitForFunction((route) => location.hash === "#" + route, route);
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
      if (route === "blocks")
        await page
          .locator('.catalog img[src*="preview-"]')
          .first()
          .evaluate(async (img, dark) => {
            await img.decode();
            if (img.src.endsWith("-dark.png") !== dark) throw Error(img.src);
          }, mood === "dark");
      await scan(mood, route);
    }
  }
  for (const [key, ratio] of samples)
    if (ratio < (/^(border|focus)/.test(key) ? 3 : 4.5)) errors.push([key, ratio]);
  if (process.env.SHOW_COLORS) console.log(JSON.stringify([...samples]));
  assert.deepEqual(errors, []);
  console.log("72 Story panels combinations, 45 layout and axe scans passed");
} finally {
  await browser.close();
  await server.close();
}

async function scan(mood, view) {
  const issues = await page.evaluate(async () => {
    const results = (await window.axe.run()).violations.map((v) => [
      v.id,
      v.nodes.map((n) => [n.target, n.failureSummary]),
    ]);
    if (document.documentElement.scrollWidth > innerWidth) results.push("overflow");
    return results;
  });
  if (issues.length) errors.push([mood, view, issues]);
}

// Resolve CSS color-mix to actual sRGB bytes. These samples all sit on opaque flat fills.
function readColors(focus = false) {
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  function hex(color, base = "white") {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 1, 1);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    return (
      "#" +
      Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3), (x) =>
        x.toString(16).padStart(2, "0"),
      ).join("")
    );
  }
  if (focus) {
    const style = getComputedStyle(document.querySelector(".intro .primary"));
    if (style.outlineStyle === "none") throw Error("Missing keyboard outline");
    return [
      ["focus", hex(style.outlineColor), hex(getComputedStyle(document.body).backgroundColor)],
    ];
  }
  return [
    "h1 em",
    ".primary",
    ".tabs [aria-pressed=true]",
    ".tabs [aria-pressed=false]",
    ".inside h3",
    ".inside p",
    ".inside .bless-button",
    ".demo-actions .bless-button--outline",
    "header label",
    ".settings select",
  ].map((selector) => {
    const node = document.querySelector(selector);
    const border =
      selector === "header label" ||
      selector === ".settings select" ||
      selector.endsWith("--outline");
    const style = getComputedStyle(node);
    let surface = node;
    while (getComputedStyle(surface).backgroundColor === "rgba(0, 0, 0, 0)")
      surface = surface.parentElement;
    const bg = getComputedStyle(surface).backgroundColor;
    return [
      border ? "border " + selector : selector,
      hex(border ? style.borderTopColor : style.color, bg),
      hex(bg),
    ];
  });
}
function contrast(fg, bg) {
  function luminance(value) {
    const [r, g, b] = value
      .slice(1)
      .match(/../g)
      .map((n) => parseInt(n, 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  const a = luminance(fg),
    b = luminance(bg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
