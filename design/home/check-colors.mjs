import assert from "node:assert/strict";
import { chromium, firefox } from "playwright";
import { moods } from "./moods.ts";
import { palettes } from "./settings.ts";
import { start } from "./serve.mjs";

const engine = process.argv.includes("--firefox") ? firefox : chromium;
const [browser, server] = await Promise.all([engine.launch(), start()]);
const page = await browser.newPage({
  reducedMotion: "reduce",
  colorScheme: "dark",
});
const results = [];
const playground = [
  [".modes [aria-pressed=true]", "Selected Expression"],
  [".modes [aria-pressed=false]", "Other Expression"],
  [".swatches [aria-pressed=true]", "Selected palette"],
  [".swatches [aria-pressed=false]", "Other palette"],
  [".controls .hint", "Animation hint"],
  [".controls select", "Preview height"],
  [".controls .guide-link", "Comparison link"],
  [".choices [aria-pressed=true]", "Selected passage"],
  [".choices [aria-pressed=false]", "Other passage"],
  [".bless-excerpt__name", "Passage title"],
  [".bless-excerpt__meta", "Passage metadata"],
  [".passage p", "First paragraph"],
  [".paper [role=status]", "Preview state"],
  [".paper .bless-button--outline", "Expand full"],
];
const review = [
  [".review-tools [role=status]", "Progress"],
  [".review-tools button", "Reset"],
  ["section:last-child .changed", "Changed hours"],
  ["section:last-child .note b", "Signed change"],
  ["section:last-child .note > span", "Reason"],
  ["section:last-child tfoot td", "Total"],
];

try {
  page.setDefaultTimeout(5000);
  await open("playground", ".bench");
  await measure(playground, ".bench :is(button:enabled,select,input,a)");
  await checkPaletteKeyboard();
  await page.setViewportSize({ width: 1280, height: 840 });
  await open("reconcile", ".review-tools");
  for (const checkbox of await page
    .locator(".panels section:last-child input")
    .all())
    await checkbox.press("Space");
  await page.getByText("Approval pending", { exact: true }).waitFor();
  await measure(
    review,
    ".review-tools :is(select,button), .panels section:last-child input",
  );
  const pairs = new Set(results.map((s) => s.ink + " " + s.surface));
  if (process.env.SHOW_COLORS) console.log(JSON.stringify([...pairs]));
  const lowest = new Map();
  for (const s of results) {
    const previous = lowest.get(s.label);
    if (!previous || s.ratio < previous.ratio) lowest.set(s.label, s);
  }
  for (const s of lowest.values())
    console.log(s.label, s.ratio.toFixed(3), s.ink, s.surface, s.context);
  assert.deepEqual(
    [...lowest.values()].filter((s) => s.ratio < s.minimum),
    [],
  );
  console.log(engine.name(), results.length, "samples", pairs.size, "pairs");
} finally {
  await browser.close();
  await server.close();
}

async function open(route, selector) {
  await page.goto(server.resolvedUrls.local[0] + "#" + route);
  await page.locator(selector).waitFor();
  await page.evaluate(async () => {
    window.sample = (await import("/contrast.ts")).sampleContrast;
    await document.fonts.ready;
  });
  await page.keyboard.press("Tab");
}

async function measure(fields, controls) {
  for (const mood of Object.keys(moods)) {
    await page.getByLabel("Mood", { exact: true }).selectOption(mood);
    for (const palette of palettes) {
      await page.getByLabel("Palette", { exact: true }).selectOption(palette);
      const samples = await page.evaluate(sampleAppearance, {
        fields,
        controls,
        mood,
        palette,
      });
      results.push(
        ...samples.map((s) => ({ ...s, context: mood + " " + palette })),
      );
    }
  }
}

// Runs in the browser. Move focus one control at a time so its outline is painted.
function sampleAppearance({ fields, controls, mood, palette }) {
  const { theme, palette: active } = document.documentElement.dataset;
  if (theme !== mood || active !== palette.toLowerCase())
    throw Error("Appearance did not update");
  const root = document.querySelector("main");
  const samples = window
    .sample(root, fields)
    .filter((s) => s.label !== "Keyboard focus");
  for (const [, label] of fields)
    if (!samples.some((s) => s.label === label))
      throw Error("Missing " + label);
  for (const control of root.querySelectorAll(controls)) {
    if (!control.getClientRects().length) continue;
    control.focus({ preventScroll: true });
    const [focus] = window.sample(root, []);
    if (!focus || document.activeElement !== control)
      throw Error("Missing focus " + control.outerHTML.slice(0, 100));
    samples.push({
      ...focus,
      label:
        "Focus " +
        (control.parentElement.classList[0]?.startsWith("svelte-")
          ? control.tagName
          : control.parentElement.classList[0] || control.tagName),
    });
  }
  return samples;
}

async function checkPaletteKeyboard() {
  const choices = page.locator(".swatches button");
  const selected = page.locator(".swatches [aria-pressed=true]");
  await page.getByLabel("Palette", { exact: true }).selectOption("Megumi");
  await page.getByLabel("Mood", { exact: true }).selectOption("light");
  for (const width of [320, 360, 701, 920, 921, 1366]) {
    await page.setViewportSize({ width, height: 840 });
    await choices.first().focus();
    for (const name of palettes) {
      const focused = page.locator(".swatches button:focus-visible");
      assert.equal(await focused.innerText(), name);
      await page.keyboard.press("Space");
      assert.equal(await selected.innerText(), name);
      const fits = await selected.evaluate((button) => {
        const dot = button.querySelector("span");
        const label = document.createRange();
        label.selectNodeContents(button.lastChild);
        return (
          getComputedStyle(button).outlineStyle === "solid" &&
          getComputedStyle(dot).outlineStyle === "solid" &&
          button.offsetHeight >= 44 &&
          button.offsetWidth >= 44 &&
          label.getClientRects().length === 1 &&
          button.scrollWidth <= button.clientWidth
        );
      });
      assert(fits, name + " at " + width);
      await page.keyboard.press("Tab");
      assert.equal(await selected.innerText(), name);
      assert(
        await selected
          .locator("span")
          .evaluate((dot) => getComputedStyle(dot).outlineStyle === "solid"),
      );
    }
  }
  if (engine !== chromium) return;
  await page.emulateMedia({ forcedColors: "active" });
  await page.setViewportSize({ width: 320, height: 840 });
  assert.deepEqual(await choices.allInnerTexts(), palettes);
  await choices.first().focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("Tab");
  assert.equal(await selected.innerText(), "Megumi");
  assert.equal(
    await page.locator(".swatches :focus-visible").innerText(),
    "Utaha",
  );
  const styles = await page
    .locator(".bench button[aria-pressed=true]")
    .evaluateAll((buttons) =>
      buttons.map((button) => getComputedStyle(button).textDecorationStyle),
    );
  assert.deepEqual(styles, ["double", "double", "double"]);
  await page.emulateMedia({ forcedColors: "none" });
}
