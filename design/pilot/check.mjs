import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { expressionAttributes } from "./context.ts";
import { chromium } from "playwright";
import { contrastRatio } from "../../packages/core/src/utils/contrast.ts";
import { defaults, expressions, resolveScope } from "./expression.ts";

const choices = [undefined, ...expressions];
const motion = [undefined, false, true];
let cases = 0;
for (const app of scopes()) {
  for (const section of scopes()) {
    const parent = resolveScope(resolveScope(defaults, app), section);
    for (const component of scopes()) {
      assert.deepEqual(resolveScope(parent, component), {
        expression: component.expression ?? section.expression ?? app.expression ?? "continuity",
        expressionMotion:
          component.expressionMotion ?? section.expressionMotion ?? app.expressionMotion ?? true,
      });
      cases++;
    }
  }
}
console.log(cases, "scope combinations passed");

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.setContent(
    '<section><button data-bless-expression="continuity">Retry reply</button></section>',
  );
  for (const path of ["../../packages/core/tokens.css", "./tokens.css"]) {
    await page.addStyleTag({ path: fileURLToPath(new URL(path, import.meta.url)) });
  }
  for (const expression of expressions) {
    for (const theme of ["light", "golden", "dark"]) {
      for (const palette of ["megumi", "utaha", "izumi", "michiru", "eriri", "tomoya"]) {
        await checkColors(page, { expression, theme, palette });
      }
    }
  }
  console.log("72 Expression, mood and palette combinations passed");
  for (const reduced of [false, true]) {
    await page.emulateMedia({ reducedMotion: reduced ? "reduce" : "no-preference" });
    for (const calm of [false, true]) {
      for (const enabled of [false, true]) {
        const durations = await page.evaluate(
          ({ calm, attributes }) => {
            document.querySelector("section").dataset.motion = calm ? "calm" : "";
            const button = document.querySelector("button");
            for (const [key, value] of Object.entries(attributes)) button.setAttribute(key, value);
            const style = getComputedStyle(button);
            return ["feedback", "emphasis"].map((key) =>
              style.getPropertyValue("--pilot-" + key).trim(),
            );
          },
          { calm, attributes: expressionAttributes({ ...defaults, expressionMotion: enabled }) },
        );
        assert.deepEqual(
          durations,
          reduced || !enabled ? ["0ms", "0ms"] : ["140ms", calm ? "140ms" : "240ms"],
        );
      }
    }
  }
  console.log("8 motion combinations passed");
} finally {
  await browser.close();
}

function* scopes() {
  for (const expression of choices) {
    for (const expressionMotion of motion) yield { expression, expressionMotion };
  }
}

async function checkColors(page, context) {
  const colors = await page.evaluate(({ expression, theme, palette }) => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    if (palette === "megumi") delete root.dataset.palette;
    else root.dataset.palette = palette;
    const button = document.querySelector("button");
    button.dataset.blessExpression = expression;
    const style = getComputedStyle(button);
    const keys = ["content", "surface", "action", "action-label", "focus", "error"];
    return Object.fromEntries(
      keys.map((key) => [key, style.getPropertyValue("--pilot-" + key).trim()]),
    );
  }, context);
  for (const [foreground, background, minimum] of [
    ["content", "surface", 4.5],
    ["error", "surface", 4.5],
    ["action-label", "action", 4.5],
    ["focus", "surface", 3],
  ]) {
    const ratio = contrastRatio(colors[foreground], colors[background]);
    assert(ratio >= minimum, JSON.stringify({ context, foreground, background, ratio, colors }));
  }
}
