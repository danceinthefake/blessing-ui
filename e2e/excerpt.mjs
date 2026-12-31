import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { ready } from "./site.mjs";

const { compile } = createRequire(
  new URL("../apps/docs/package.json", import.meta.url),
)("svelte/compiler");

export async function checkExcerpt(browser, base) {
  for (const id of [false, true]) {
    const page = await browser.newPage({
      viewport: id ? { width: 320, height: 640 } : { width: 1366, height: 850 },
      hasTouch: true,
      reducedMotion: "no-preference",
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    try {
      await page.addInitScript(() => {
        window.writes = [];
        Object.defineProperty(navigator, "clipboard", {
          value: {
            writeText: (text) =>
              new Promise((resolve, reject) =>
                window.writes.push({ text, resolve, reject }),
              ),
          },
        });
      });
      const url = base + (id ? "/id" : "") + "/components/excerpt";
      await page.goto(url + "?expression=composition&motion=off&from=private");
      await ready(page);
      await editAndShare(page, id);
      await rejectInvalidSettings(page, id, url);
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  }
}

async function editAndShare(page, id) {
  const chapter = page.locator(".excerpt-lab").first();
  const lab = page.locator(".excerpt-lab").last();
  const card = lab.locator(".bless-excerpt");
  const expand = card.locator("footer button").first();
  const [style, motion, height] = await lab.locator("select").all();
  const reader = lab.getByRole("checkbox");
  const code = lab.locator("pre code");
  const link = lab.locator("[data-example-link]");
  const actions = lab.locator(".actions button");
  const history = await page.evaluate(() => window.history.length);

  for (const example of [chapter, lab]) {
    const buttons = example.locator("footer button");
    assert.deepEqual(
      (await buttons.allTextContents()).map((text) => text.trim()),
      id
        ? ["Baca semua", "Mode baca", "Tutup"]
        : ["Expand full", "Open reader", "Close"],
    );
  }
  await chapter.locator("footer button").first().tap();
  await expand.tap();
  assert.equal((await expand.textContent()).trim(), id ? "Ringkas" : "Collapse");
  await lab.locator("[data-customize]").press("Enter");
  await lab.locator(".demo__toggle").press("Enter");
  assert.equal(await card.getAttribute("data-bless-expression"), "composition");
  assert.equal(await card.getAttribute("data-expression-motion"), "off");
  await motion.selectOption({ index: 1 });
  for (const [expression, cue] of Object.entries({
    continuity: "bless-follow",
    composition: "bless-frame",
    dialogue: "bless-answer",
    narration: "bless-read",
  })) {
    await style.selectOption(expression);
    assert.equal(
      await card.evaluate(
        (el) => getComputedStyle(el, "::after").animationName,
      ),
      cue,
    );
    assert.equal(await expand.getAttribute("aria-expanded"), "true");
    compile(await code.textContent(), {});
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(
    await card.evaluate((el) => getComputedStyle(el, "::after").animationName),
    "none",
  );
  assert.ok(await lab.locator(".reduced").isVisible());
  await motion.selectOption({ index: 2 });
  await height.selectOption("7rem");
  await reader.press("Space");
  assert.equal(await card.locator("footer button").count(), 1);
  assert.equal(
    await chapter
      .locator("footer button")
      .first()
      .getAttribute("aria-expanded"),
    "true",
  );
  assert.equal(await page.evaluate(() => window.history.length), history);
  await actions.first().press("Enter");
  assert.equal(
    await page.evaluate(() => document.activeElement.id),
    "excerpt-handover",
  );
  await page.keyboard.press("Tab");
  assert.ok(await expand.evaluate((node) => node === document.activeElement));

  const source = readFileSync(
    `apps/docs/demos/ExcerptHandover${id ? "Id" : ""}.svelte`,
    "utf8",
  ).trimEnd();
  const expected = source
    .replace("$state(false)", "$state(true)")
    .replace(
      'maxHeight="8rem"',
      'maxHeight="7rem"\n  reader={false}\n  expression="narration"\n  expressionMotion={false}',
    );
  assert.equal(await code.textContent(), expected);
  compile(expected, {});
  const copy = lab.locator(".demo__code button");
  await copy.tap();
  assert.equal(await page.evaluate(() => writes[0].text), expected);
  await height.selectOption("9rem");
  await height.selectOption("7rem");
  await page.evaluate(() => writes[0].reject());
  assert.equal(
    await lab.locator(".demo__code [role=status]").textContent(),
    "",
  );

  await link.tap();
  await page.evaluate(() => writes[1].reject());
  await lab.locator(".share [data-manual]").waitFor();
  await link.press("Enter");
  const field = lab.locator(".share input");
  const shared = await page.evaluate(() => writes[1].text);
  assert.equal(
    await field.evaluate((input) =>
      input.value.slice(input.selectionStart, input.selectionEnd),
    ),
    shared,
  );
  assert.equal(new URL(shared).hash, "#excerpt-handover");
  assert.equal(new URL(shared).searchParams.has("from"), false);
  assert.equal(new URL(page.url()).searchParams.get("from"), "private");
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );

  await page.goto(shared);
  await ready(page);
  assert.equal(await code.textContent(), expected);
  assert.equal(await expand.getAttribute("aria-expanded"), "true");
  assert.equal(
    await chapter
      .locator("footer button")
      .first()
      .getAttribute("aria-expanded"),
    "false",
  );
  await lab.locator("[data-customize]").tap();
  await actions.last().tap();
  assert.equal(await card.getAttribute("data-bless-expression"), "composition");
  assert.equal(await card.getAttribute("data-expression-motion"), "off");
  assert.equal(await expand.getAttribute("aria-expanded"), "true");
  assert.equal(await height.inputValue(), "8rem");
  assert.ok(await reader.isChecked());
  await expand.tap();
  assert.equal(await code.textContent(), source);
  assert.equal(
    await page.evaluate(() => localStorage.getItem("bless-expression")),
    null,
  );
}

async function rejectInvalidSettings(page, id, url) {
  await page.goto(
    url +
      "?passage=chapter&height=99rem&reading=unknown&cue=true&reader=no&open=yes",
  );
  await ready(page);
  const source = readFileSync(
    `apps/docs/demos/ExcerptChapter${id ? "Id" : ""}.svelte`,
    "utf8",
  ).trimEnd();
  assert.equal(
    await page.locator(".excerpt-lab pre code").first().textContent(),
    source,
  );
}
