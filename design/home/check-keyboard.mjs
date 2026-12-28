import assert from "node:assert/strict";
import { chromium } from "playwright";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
const page = await browser.newPage({ reducedMotion: "reduce" });
const press = (key) => page.keyboard.press(key);
const panels = page.locator(".panels");
const status = panels.getByRole("status");
const modes = ["continuity", "composition", "dialogue", "narration"];
const issues = [];
try {
  page.setDefaultTimeout(4000);
  page.on("pageerror", (e) => issues.push(e.message));
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 600 });
    await page.emulateMedia({
      forcedColors: width === 320 ? "active" : "none",
      reducedMotion: "reduce",
    });
    for (const mode of modes) {
      await story("chapter", mode);
      await story("correction", mode);
    }
  }
  assert.deepEqual(issues, []);
  console.log("16 keyboard journeys and 32 dialog round trips passed");
} finally {
  await browser.close();
  await server.close();
}

async function story(route, mode) {
  const chapter = route === "chapter";
  await page.goto(server.resolvedUrls.local[0] + "#" + route);
  await panels.waitFor();
  assert.match(await page.title(), chapter ? /Maya’s edit/ : /Rina’s timesheet/);
  await tabTo(".expression");
  await press("Home");
  for (let i = 0; i < modes.indexOf(mode); i++) await press("ArrowDown");
  assert.equal(await panels.getAttribute("data-expression"), mode);
  await tabTo(".panels select");
  await step("Tab", ".panels .bless-button");
  const decline = chapter && page.viewportSize().width === 320;
  if (decline) await step("Tab", ".decisions .bless-button--outline");
  const choice = await panels.locator("button:focus").elementHandle();
  await step("Enter", ".panels .bless-button");
  assert(await choice.evaluate((el) => document.activeElement === el));
  assert.match(await status.innerText(), /didn’t receive/);
  if (chapter) {
    await reference(".decisions button");
    await step("Enter", ".decisions button");
    assert.match(await status.innerText(), /Maya received/);
    assert.equal(
      await panels.locator(".record span").innerText(),
      `Edits ${decline ? 0 : 1} · Reply attempts 2`,
    );
    return;
  }
  await step("Space", ".submission button");
  assert.deepEqual(await panels.locator(".submission dd").allInnerTexts(), ["1", "2"]);
  await step("Enter", ".review textarea");
  const note = "Checked Friday with Rina.";
  await page.keyboard.type(note);
  await reference(".review textarea");
  assert.equal(await panels.locator("textarea").inputValue(), note);
  await step("Tab", ".bless-approval__buttons button");
  await step("Enter", ".restart");
  assert.match(await status.innerText(), /approved 23 hours/);
  const id = await status.getAttribute("id");
  assert(id);
  assert.equal(await panels.locator(".restart").getAttribute("aria-describedby"), id);
}

async function reference(resume) {
  const before = await status.innerText();
  await tabTo(".panels .inspect");
  const close = "dialog[open] .bless-modal__close";
  const back = "dialog[open] footer button";
  await step("Enter", close);
  await step("Shift+Tab", back);
  await step("Tab", close);
  await step("Tab", ".api-note");
  await press("End");
  await page.waitForFunction(() => {
    const el = document.activeElement;
    return el.scrollHeight <= el.clientHeight || el.scrollTop > 0;
  });
  await step("Escape", ".panels .inspect");
  await step("Enter", close);
  await step("Shift+Tab", back);
  await step("Enter", resume);
  assert.equal(await status.innerText(), before);
}

async function tabTo(selector) {
  for (let n = 0; n < 16; n++) {
    await press("Tab");
    await visible();
    if (await page.evaluate((s) => document.activeElement.matches(s), selector)) return;
  }
  assert.fail("Could not reach " + selector);
}

async function step(key, selector) {
  await press(key);
  await page.waitForFunction((s) => document.activeElement.matches(s), selector);
  await visible();
}

async function visible() {
  const focus = await page.evaluate(() => {
    const el = document.activeElement;
    const style = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    return {
      target: el.tagName + "." + el.className,
      outline: style.outlineStyle,
      visible:
        rect.top >= -1 &&
        rect.bottom <= innerHeight + 1 &&
        rect.left >= -1 &&
        rect.right <= innerWidth + 1,
    };
  });
  assert(focus.visible && focus.outline !== "none", JSON.stringify(focus));
}
