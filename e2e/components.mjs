import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { componentPages, contentPages, ready } from "./site.mjs";

const metadata = JSON.parse(readFileSync("apps/docs/.vitepress/meta.json", "utf8"));

export async function checkComponents(browser, base) {
  checkComponentRedirects();
  await beforeHydration(browser, base);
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
      await catalog(page, url, id);
      await readPassages(page, id);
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

// Cloudflare applies _redirects before serving the HTML. The local test server
// serves files directly, so check the deployed rules against the authored pages.
function checkComponentRedirects() {
  const rules = readFileSync("apps/docs/dist/_redirects", "utf8").split(/\r?\n/);
  const redirects = new Set(rules.filter((rule) => rule.startsWith("/id/components")));
  const translated = new Set(contentPages("id/components"));
  for (const page of componentPages()) {
    if (translated.has("/id" + page)) continue;
    for (const suffix of ["", "/", ".html"]) {
      const rule = `/id${page}${suffix} ${page} 302`;
      assert.ok(redirects.delete(rule), "Missing English fallback: " + rule);
    }
  }
  assert.deepEqual([...redirects], [], "Unexpected redirects for Indonesian components");
}

async function beforeHydration(browser, base) {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 640 },
    hasTouch: true,
  });
  try {
    for (const prefix of ["", "/id"]) {
      await page.goto(base + prefix + "/components/");
      const index = page.locator(".component-index");
      assert.ok(await index.locator("form").isHidden());
      const names = await index.locator("[data-exports]").evaluateAll((cards) =>
        cards.flatMap((card) => card.dataset.exports.split(" ")),
      );
      assert.deepEqual(names.sort(), Object.keys(metadata).sort());
    }
    await page.goto(base + "/components/alert");
    // AlertBasic has no CSS of its own. Its imported component needs styles on first paint.
    assert.equal(await page.locator('head link[href$="/BlessAlert.css"]').count(), 1);
    assert.ok(await page.locator(".demo__preview .bless-alert").first().isVisible());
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

async function catalog(page, url, id) {
  await page.goto(url + "?q=approval-flow");
  await ready(page);
  const index = page.locator(".component-index");
  const q = index.locator("input");
  const group = index.locator("select");
  const matches = index.locator("section:visible a:visible");
  await page.keyboard.press("/");
  assert.ok(await q.evaluate((el) => document.activeElement === el));
  assert.equal(await matches.count(), 1);
  const prefix = id ? "/id" : "";
  const query = id ? "persetujuan berikutnya" : "signs off next";
  await q.fill(query);
  await q.press("Enter");
  assert.equal(await matches.getAttribute("href"), prefix + "/components/approval-flow");
  assert.ok(await matches.evaluate((el) => document.activeElement === el));
  await page.keyboard.press("Enter");
  await page.waitForURL("**/components/approval-flow");
  await page.locator(`.related-blocks a[href="${prefix}/blocks/timesheet"]`).tap();
  await page.waitForURL("**/blocks/timesheet");
  assert.ok(
    await page
      .locator(`.block__used a[href="${prefix}/components/approval-flow"]`)
      .isVisible(),
  );
  await page.goBack();
  await page.goBack();
  await ready(page);
  assert.equal(await q.inputValue(), query);
  await q.fill("BlessField");
  await group.selectOption({ label: id ? "Formulir" : "Forms" });
  assert.ok(await index.locator(`a[href="${prefix}/components/form"]`).isVisible());
  await group.selectOption({ label: id ? "Komponen dasar" : "Primitives" });
  assert.equal(await matches.count(), 0);
  assert.match(
    await index.getByRole("status").innerText(),
    id ? /Tidak ada hasil/ : /No matches/,
  );
  await index.locator("button").tap();
  assert.equal(await q.inputValue(), "");
  assert.equal(await group.inputValue(), "");
  assert.ok(await q.evaluate((el) => document.activeElement === el));
  await q.fill("BlessExcerpt");
  await matches.tap();
  await page.waitForURL(url + "excerpt");
  await ready(page);
}

async function readPassages(page, id) {
  const previews = page.locator(".demo__preview");
  const modal = page.getByRole("dialog");
  for (const i of [0, 1]) {
    const demo = previews.nth(i);
    const expand = demo.locator(".bless-excerpt__footer button").first();
    const reader = demo.locator(".bless-excerpt__footer button").last();
    if (!i) await expand.tap();
    await reader.press("Enter");
    await modal.waitFor();
    await page.keyboard.press("Escape");
    await modal.waitFor({ state: "hidden" });
    assert.ok(await reader.evaluate((el) => el === document.activeElement));
    assert.equal(await expand.getAttribute("aria-expanded"), String(i === 0));
    assert.equal(
      await demo.getByRole("status").innerText(),
      "open = " + String(i === 0),
    );
  }
  await page.locator(".demo__toggle").first().tap();
  await page.locator(".demo__code .code-tools button").first().tap();
  const source = readFileSync(
    `apps/docs/demos/ExcerptChapter${id ? "Id" : ""}.svelte`,
    "utf8",
  );
  assert.equal(await page.evaluate(() => window.copied), source.trimEnd());
  await page.locator(".guide-links a").last().press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.id), "api");
  await page.locator('.component-guide a[href="#example"]').press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.id), "example");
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
