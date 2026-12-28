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
    '<section data-bless-expression="dialogue" data-expression-motion="off"><button data-bless-expression="continuity">Retry reply</button></section>',
  );
  await page.addStyleTag({
    path: fileURLToPath(new URL("../../packages/core/tokens.css", import.meta.url)),
  });
  for (const expression of expressions) {
    for (const theme of ["light", "golden", "dark"]) {
      for (const palette of ["megumi", "utaha", "izumi", "michiru", "eriri", "tomoya"]) {
        await checkColors(page, { expression, theme, palette });
      }
    }
  }
  console.log("72 Expression, mood and palette combinations passed");
  for (const reduced of [false, true]) {
    await page.emulateMedia({
      reducedMotion: reduced ? "reduce" : "no-preference",
    });
    for (const calm of [false, true]) {
      for (const enabled of [false, true]) {
        const durations = await page.evaluate(
          ({ calm, attributes }) => {
            document.querySelector("section").dataset.motion = calm ? "calm" : "";
            const button = document.querySelector("button");
            for (const [key, value] of Object.entries(attributes)) button.setAttribute(key, value);
            const style = getComputedStyle(button);
            return {
              cue: ["feedback", "emphasis"].map((key) =>
                style.getPropertyValue("--bless-cue-" + key).trim(),
              ),
              parent: getComputedStyle(button.parentElement)
                .getPropertyValue("--bless-cue-emphasis")
                .trim(),
              base: ["enter", "voice", "draw"].map((key) =>
                style.getPropertyValue("--bless-duration-" + key).trim(),
              ),
            };
          },
          {
            calm,
            attributes: expressionAttributes({
              ...defaults,
              expressionMotion: enabled,
            }),
          },
        );
        assert.deepEqual(
          durations.cue,
          reduced || !enabled ? ["0ms", "0ms"] : ["140ms", calm ? "140ms" : "240ms"],
        );
        assert.equal(durations.parent, "0ms");
        if (reduced) assert.deepEqual(durations.base, ["0s", "0s", "0s"]);
        else if (calm) assert.deepEqual(durations.base, ["0.14s", "0.14s", "0.14s"]);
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
    const keys = ["text", "surface", "accent", "on-accent", "accent-text", "danger-text"];
    return Object.fromEntries(
      keys.map((key) => [key, style.getPropertyValue("--bless-color-" + key).trim()]),
    );
  }, context);
  for (const [foreground, background, minimum] of [
    ["text", "surface", 4.5],
    ["danger-text", "surface", 4.5],
    ["on-accent", "accent", 4.5],
    ["accent-text", "surface", 3],
  ]) {
    const ratio = contrastRatio(colors[foreground], colors[background]);
    assert(ratio >= minimum, JSON.stringify({ context, foreground, background, ratio, colors }));
  }
}
