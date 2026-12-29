import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ready } from "./site.mjs";

export async function checkComponents(browser, base) {
  for (const id of [false, true]) {
    const url = base + (id ? "/id/components/" : "/components/");
    const page = await browser.newPage({
      viewport: { width: 320, height: 640 },
      hasTouch: true,
    });
    try {
      await page.addInitScript(() => {
        Object.defineProperty(navigator, "clipboard", {
          value: {
            writeText: async (text) => {
              window.copied = text;
            },
          },
        });
      });
      await page.goto(url + "button");
      await ready(page);
      await customize(page, id);
      await saveDraft(page, id);
    } finally {
      await page.close();
    }
  }
  const page = await browser.newPage();
  try {
    await checkPress(page, base);
  } finally {
    await page.close();
  }
}

async function customize(page, id) {
  const lab = page.locator(".button-lab");
  const action = lab.locator(".chapter button");
  const target = await action.boundingBox();
  assert.ok(target.height >= 44 && target.y + target.height < 640);
  await action.press("Enter");
  await lab.locator("select").first().selectOption("solid");
  await lab.locator("select").last().selectOption("sm");
  assert.equal(await action.innerText(), id ? "Urungkan" : "Undo");
  assert.ok((await action.boundingBox()).height >= 44);
  await lab.locator(".demo__toggle").tap();
  await lab.locator(".code-tools button").tap();
  const source = readFileSync(
    `apps/docs/demos/FirstButton${id ? "Id" : ""}.svelte`,
    "utf8",
  );
  assert.equal(
    await page.evaluate(() => window.copied),
    source.trimEnd().replace('variant="outline"', 'variant="solid" size="sm"'),
  );
  await action.press("Space");
  assert.equal(
    await lab.locator(".chapter p").innerText(),
    id ? "Belum dibaca" : "Unread",
  );
  assert.ok(
    await page.evaluate(
      () =>
        document.body.scrollWidth <= innerWidth &&
        [...document.querySelectorAll("main pre, main table")].every(
          (el) => el.scrollWidth <= el.clientWidth,
        ),
    ),
  );
}

async function saveDraft(page, id) {
  const save = page.locator(".demo__preview .bless-button").last();
  await save.press("Enter");
  assert.equal(await save.getAttribute("aria-busy"), "true");
  await page.keyboard.press("Enter");
  assert.ok(await save.evaluate((el) => el === document.activeElement));
  await page
    .locator('.demo__preview [role="status"]', {
      hasText: id ? "Tersimpan" : "Saved",
    })
    .waitFor();
  assert.equal(await save.getAttribute("aria-busy"), null);
}

async function checkPress(page, base) {
  const url = base + "/components/button";
  const button = page.locator(".chapter button").first();
  for (const [query, animation] of [
    ["", "bless-follow"],
    ["?expression=composition", "bless-frame"],
    ["?expression=dialogue", "bless-answer"],
    ["?expression=narration", "bless-read"],
    ["?expression=narration&motion=off", "none"],
  ]) {
    await page.goto(url + query);
    await ready(page);
    await button.press("Enter");
    const motion = () =>
      button.evaluate((el) => getComputedStyle(el, "::after").animationName);
    assert.equal(await motion(), animation);
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await motion(), "none");
    await page.emulateMedia({ reducedMotion: "no-preference" });
  }
  await page.locator(".button-lab select").first().selectOption("solid");
  await page.evaluate(() => {
    document.documentElement.dataset.theme = "dark";
    document.documentElement.classList.add("dark");
  });
  await button.hover();
  await page.mouse.down();
  for (const palette of [
    "megumi",
    "utaha",
    "izumi",
    "michiru",
    "eriri",
    "tomoya",
  ]) {
    const colors = await button.evaluate((el, name) => {
      document.documentElement.dataset.palette = name;
      const style = getComputedStyle(el);
      const probe = document.createElement("span");
      probe.style.background = "var(--bless-color-accent)";
      probe.style.color = "var(--bless-color-on-accent)";
      el.append(probe);
      const expected = getComputedStyle(probe);
      const matches =
        style.backgroundColor === expected.backgroundColor &&
        style.color === expected.color;
      probe.remove();
      return matches;
    }, palette);
    assert.ok(
      colors,
      `Night ${palette} must pair pressed ink and fill while hovering`,
    );
  }
  await page.mouse.up();
}
