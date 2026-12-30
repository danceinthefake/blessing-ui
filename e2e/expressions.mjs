import assert from "node:assert/strict";
import { ready } from "./site.mjs";

export async function checkExpressions(browser, base) {
  for (const id of [false, true]) {
    const page = await browser.newPage({
      viewport: id ? { width: 320, height: 640 } : { width: 1366, height: 840 },
      hasTouch: id,
      reducedMotion: "no-preference",
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    try {
      const path = (id ? "/id" : "") + "/guide/expressions";
      await page.goto(base + path + "?from=guide&button=unknown");
      await ready(page);
      const lab = page.locator(".expression-lab");
      const card = lab.locator(".bless-card");
      const action = lab.locator(".bless-button");
      const select = (key) => lab.locator("select[name=" + key + "]");
      const appearance = async (node, expression, motion) => {
        assert.equal(
          await node.getAttribute("data-bless-expression"),
          expression,
        );
        assert.equal(await node.getAttribute("data-expression-motion"), motion);
      };
      await appearance(action, "continuity", "on");
      await action.focus();
      await page.keyboard.press("Enter");
      const status = lab.getByRole("status");
      const result = id ? "Sudah dibaca" : "Read";
      assert.equal(await status.innerText(), result);

      for (const [value, animation] of Object.entries({
        composition: "bless-frame",
        dialogue: "bless-answer",
        narration: "bless-read",
        continuity: "bless-follow",
      })) {
        await select("section").selectOption(value);
        await appearance(card, value, "on");
        await appearance(action, value, "on");
        assert.equal(await cue(card), animation);
        assert.equal(await status.innerText(), result);
      }
      await select("section").selectOption("composition");
      await select("sectionMotion").selectOption({ index: 2 });
      await select("button").selectOption("dialogue");
      await appearance(action, "dialogue", "off");
      assert.equal(await cue(card), "none");
      await select("buttonMotion").selectOption({ index: 1 });
      await appearance(card, "composition", "off");
      await appearance(action, "dialogue", "on");
      await lab.locator("summary").click();
      assert.match(
        await lab.locator("pre").first().innerText(),
        /"expressionMotion": false/,
      );
      await page.emulateMedia({ reducedMotion: "reduce" });
      await action.focus();
      assert.equal(await cue(action), "none");
      assert.ok(await lab.locator(".reduced").isVisible());
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      const sizes = await lab
        .locator("button, select, summary")
        .evaluateAll((nodes) =>
          nodes.map((node) => Math.min(node.offsetWidth, node.offsetHeight)),
        );
      assert.ok(
        sizes.every((size) => size >= 44),
        String(sizes),
      );
      assert.equal(
        await page.evaluate(() => localStorage.getItem("bless-expression")),
        null,
      );
      await page.reload();
      await ready(page);
      await appearance(card, "composition", "off");
      await appearance(action, "dialogue", "on");
      await page.locator(".appearance-trigger").click();
      await page
        .locator("#appearance-panel .expressions")
        .getByText("Narration")
        .click();
      await page.keyboard.press("Escape");
      await appearance(action, "dialogue", "on");
      await action.click();
      await lab.locator(".application button").click();
      await appearance(card, "narration", "on");
      await appearance(action, "narration", "on");
      assert.equal(await status.innerText(), result);
      assert.equal(new URL(page.url()).search, "?from=guide");
      assert.equal(
        await page.evaluate(() => localStorage.getItem("bless-expression")),
        "narration",
      );
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  }
}

function cue(node) {
  return node.evaluate((el) => getComputedStyle(el, "::after").animationName);
}
