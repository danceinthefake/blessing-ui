import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { expressions } from "./expression.ts";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(6000);
  page.setDefaultNavigationTimeout(30000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (["warning", "error"].includes(msg.type())) errors.push(msg.text());
  });
  const response = await page.goto(server.resolvedUrls.local[0]);
  assert.match(await response.text(), /The editor’s copy/);
  await page.waitForSelector("html[data-ready]");
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  const axe = async () =>
    assert.deepEqual(
      await page.evaluate(async () =>
        (await window.axe.run()).violations.map((v) => [
          v.id,
          v.nodes.map((n) => [n.target, n.failureSummary]),
        ]),
      ),
      [],
    );
  const button = (name) => page.getByRole("button", { name, exact: true });
  const press = (key) => page.keyboard.press(key);
  const focused = async (locator) => {
    await page.waitForFunction(
      (el) => el === document.activeElement,
      await locator.elementHandle(),
    );
  };
  const choose = (name) =>
    page.locator('[data-choice="' + name + '"]').evaluate((el) => el.click());
  await button("Handoff").click();
  const story = page.locator(".handoff");
  const menu = button("Choose editor");
  const preview = button("Preview copy");
  const history = button("Version history");
  const send = button("Send revision 4");
  const modal = story.locator(".bless-modal[open]");
  const first = story.getByRole("tab", { name: "Review copy" });
  const receiptTab = story.getByRole("tab", { name: "Receipt" });
  const receipt = story.getByRole("tabpanel").locator('p[tabindex="-1"]');
  const other = page.getByRole("menuitem", { name: "Rani" });
  const sharing = button("What gets shared?");
  const popover = story.locator(".bless-popover:popover-open");
  const animation = (locator) =>
    locator.evaluate((el) => getComputedStyle(el, "::after").animationName);
  await page.emulateMedia({ forcedColors: "active" });
  await first.focus();
  await press("ArrowRight");
  await focused(receiptTab);
  assert.equal(await receipt.innerText(), "No copy sent yet.");
  assert.equal(await send.count(), 0);
  assert.equal(
    await receiptTab
      .locator(".bless-skew__inner")
      .evaluate((el) => getComputedStyle(el).textDecorationLine),
    "underline",
  );
  await page.emulateMedia({ forcedColors: "none" });
  await press("Home");
  await focused(first);
  await menu.press("ArrowUp");
  await focused(other);
  await press("Shift+Tab");
  await focused(menu);
  assert.equal(await other.count(), 0);
  assert.equal(await animation(story.locator(".bless-tabs")), "none");
  await press("ArrowDown");
  await focused(page.getByRole("menuitem", { name: "Maya" }));
  await press("Tab");
  await focused(preview);
  assert.equal(await other.count(), 0);
  await menu.press("ArrowDown");
  await focused(page.getByRole("menuitem", { name: "Maya" }));
  await press("ArrowDown");
  for (const expression of expressions) {
    await choose(expression);
    await focused(other);
    assert.equal(
      await story.locator(".bless-dropdown").getAttribute("data-bless-expression"),
      expression,
    );
  }
  await press("Escape");
  await focused(menu);
  assert.match(await story.innerText(), /Revision 4 for Maya/);
  await press("Enter");
  await focused(page.getByRole("menuitem", { name: "Maya" }));
  await press("End");
  await press("Enter");
  await focused(menu);
  assert.match(await story.innerText(), /Revision 4 for Rani/);
  await sharing.press("Enter");
  await popover.waitFor();
  await press("Shift+Tab");
  await focused(send);
  await popover.waitFor({ state: "hidden" });
  await sharing.click();
  await popover.waitFor();
  await press("Escape");
  await focused(button("What gets shared?"));
  await history.focus();
  await story.getByRole("tooltip").waitFor();
  await press("Escape");
  await story.getByRole("tooltip").waitFor({ state: "hidden" });
  await focused(history);
  await press("Enter");
  const drawer = story.locator(".bless-sheet[open]");
  await drawer.waitFor();
  assert.match(await drawer.innerText(), /The train left at six\./);
  assert.match(await drawer.innerText(), /The last train left at six\./);
  await press("Escape");
  await focused(history);
  console.log("Tab order, menu selection, popover, tooltip and drawer passed");
  await page.selectOption("#section", { index: 2 });
  await page.selectOption("#component", { index: 3 });
  await page.selectOption("#override", { index: 2 });
  await preview.click();
  await modal.waitFor();
  const panel = modal.locator(".bless-modal__panel");
  assert.match(await panel.innerText(), /Revision 4 for Rani/);
  assert.match(await panel.innerText(), /The train left at six\./);
  assert.doesNotMatch(await panel.innerText(), /last train/);
  assert.equal(await panel.getAttribute("data-bless-expression"), "dialogue");
  assert.equal(await panel.getAttribute("data-expression-motion"), "off");
  assert.equal(
    await panel.locator(".bless-button").getAttribute("data-bless-expression"),
    "composition",
  );
  assert.equal(await animation(panel), "none");
  await axe();
  await press("Escape");
  await focused(preview);
  await page.selectOption("#section", { index: 0 });
  await page.selectOption("#component", { index: 0 });
  await page.selectOption("#override", { index: 0 });
  await preview.click();
  await modal.waitFor();
  const cues = new Set();
  await button("Back to review").focus();
  for (const expression of expressions) {
    await choose(expression);
    await focused(button("Back to review"));
    assert.equal(await panel.getAttribute("data-bless-expression"), expression);
    cues.add(await animation(panel));
    await axe();
  }
  assert.equal(cues.size, expressions.length);
  assert(!cues.has("none"));
  await press("Escape");
  await focused(preview);
  await send.click();
  await focused(button("Cancel"));
  await press("Escape");
  await focused(send);
  await send.click();
  await focused(button("Cancel"));
  await button("Cancel").click();
  await focused(send);
  await receiptTab.click();
  assert.equal(await receipt.innerText(), "No copy sent yet.");
  await button("Review the copy").click();
  await focused(first);
  await send.click();
  await focused(button("Cancel"));
  assert.match(await modal.innerText(), /Send revision 4 to Rani/);
  await button("Send copy").click();
  await modal.waitFor({ state: "hidden" });
  await focused(receipt);
  assert.match(await receipt.innerText(), /Rani received revision 4. Approval is still pending/);
  assert.equal((await story.innerText()).match(/received revision 4/g)?.length, 1);
  await axe();
  await page.click(".reference");
  await page.getByText("Back to example", { exact: true }).click();
  await focused(receiptTab);
  await button("Review the copy").click();
  await focused(first);
  assert.equal(await send.count(), 0);
  assert.equal(await menu.count(), 0);
  console.log("Local overrides, focus return, cancellation and a single receipt passed");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await preview.click();
  await modal.waitFor();
  assert.equal(await animation(panel), "none");
  await press("Escape");
  await focused(preview);
  await receiptTab.click();
  await button("Reset simulation").click();
  await focused(first);
  assert.match(await story.innerText(), /Revision 4 for Maya/);
  for (const lang of [0, 1]) {
    await page.click(".appearance");
    await page.getByLabel("Scene language").selectOption({ index: lang });
    await page.selectOption("#mood", lang ? "dark" : "light");
    await page.click(".done:visible");
    for (const expression of expressions) {
      await choose(expression);
      for (const width of [260, 460, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        assert(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          [width, lang, expression].join(" "),
        );
        await axe();
        if (width !== 260) continue;
        await button(lang ? "Kirim revisi 4" : "Send revision 4").click();
        await focused(button(lang ? "Batal" : "Cancel"));
        await axe();
        assert(
          await modal.locator(".bless-modal__footer button").evaluateAll(
            (buttons) =>
              buttons.length === 2 &&
              buttons.every((el) => {
                const range = document.createRange();
                range.selectNodeContents(el.querySelector(".bless-skew__inner") ?? el);
                return el.scrollWidth <= el.clientWidth && range.getClientRects().length === 1;
              }),
          ),
        );
        await press("Escape");
        await focused(button(lang ? "Kirim revisi 4" : "Send revision 4"));
        await press("Enter");
        await focused(button(lang ? "Batal" : "Cancel"));
        await press("Tab");
        await focused(button(lang ? "Kirim salinan" : "Send copy"));
        await press("Enter");
        await focused(receipt);
        assert.match(
          await receipt.innerText(),
          lang ? /Maya menerima revisi 4/ : /Maya received revision 4/,
        );
        await axe();
        await button(lang ? "Ulangi simulasi" : "Reset simulation").click();
        await focused(story.getByRole("tab").first());
      }
    }
  }
  const touch = await browser.newPage({ hasTouch: true, viewport: { width: 260, height: 800 } });
  touch.setDefaultTimeout(6000);
  await touch.goto(server.resolvedUrls.local[0]);
  await touch.waitForSelector("html[data-ready]");
  const tap = (name) => touch.getByRole("button", { name, exact: true }).tap();
  await tap("Handoff");
  async function checkTargets(selector) {
    const sizes = await touch
      .locator(".handoff " + selector)
      .evaluateAll((nodes) =>
        nodes.map((el) => [el.offsetWidth, el.offsetHeight, el.textContent.trim()]),
      );
    assert(sizes.length && sizes.every(([w, h]) => w >= 44 && h >= 44), JSON.stringify(sizes));
  }
  for (const expression of expressions) {
    await touch.locator('[data-choice="' + expression + '"]').tap();
    await checkTargets("button:visible");
    await tap("Choose editor");
    await checkTargets('[role="menuitem"]:visible');
    await touch.getByRole("menuitem", { name: "Rani" }).tap();
    for (const name of ["Preview copy", "Version history", "Send revision 4"]) {
      await tap(name);
      await checkTargets("dialog[open] button:visible");
      await tap(name === "Send revision 4" ? "Cancel" : "Close");
    }
  }
  await touch.close();
  // Exercise the alternate navigation patterns without adding duplicate controls to Handoff.
  await page.goto(new URL("navigation-fixture.html", server.resolvedUrls.local[0]).href);
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  const current = (selector) => page.locator(selector + ' [aria-current="page"]');
  for (const expression of expressions) {
    await page.getByLabel("Expression").selectOption(expression);
    await page.mouse.move(0, 0);
    assert.equal(await page.locator('nav[data-bless-expression="' + expression + '"]').count(), 6);
    for (const selector of [".bless-sidebar-nav", ".bless-breadcrumb"]) {
      assert.equal(await current(selector).innerText(), "Chapter 4");
    }
    const links = page.locator(".bless-pagenav a");
    assert.deepEqual(await links.evaluateAll((nodes) => nodes.map((n) => n.hash)), [
      "#chapter-3",
      "#chapter-5",
    ]);
    await links.first().focus();
    await press("Tab");
    await focused(links.last());
    await button("Chapters").press("ArrowDown");
    await focused(page.locator(".bless-navmenu__link").first());
    await press("Escape");
    await focused(button("Chapters"));
    await button("Draft").press("ArrowDown");
    await focused(page.getByRole("menuitem", { name: "Compare" }));
    await press("ArrowRight");
    await focused(page.getByRole("menuitem", { name: "Preview" }));
    await press("Escape");
    await focused(button("Review"));
    await button("Revision 4").press("Shift+F10");
    await focused(page.getByRole("menuitem", { name: "Compare" }));
    await press("Escape");
    await focused(button("Revision 4"));
    await button("More actions").press("Enter");
    await button("Cancel").press("Enter");
    await focused(button("More actions"));
    await button("History").press("Enter");
    assert.equal(await current(".bless-bottom-tabs").innerText(), "History");
    await button("Copy").press("Enter");
    await axe();
  }
  console.log("Eight alternate navigation components passed in all four Expressions");
  assert.deepEqual(errors, []);
  console.log("24 bilingual handoff layouts and axe cases passed");
} finally {
  await browser.close();
  await server.close();
}
