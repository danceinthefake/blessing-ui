import assert from "node:assert/strict";
import { chromium, firefox } from "playwright";
import { start } from "./serve.mjs";

const engine = process.argv.includes("--firefox") ? firefox : chromium;
const server = await start();
const base = server.resolvedUrls.local[0];
const browser = await engine.launch();
const page = await browser.newPage();
const section = page.locator(".chain select").first();
const component = page.locator(".chain select").last();
const simulation = page.locator(".panels select");
const action = page.locator(".panels .bless-button").first();
const note = page.locator(".review textarea");
const errors = [];

try {
  page.setDefaultTimeout(5000);
  page.on("pageerror", (error) => errors.push(error.message));
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 720 });
    for (const route of ["chapter", "correction"]) {
      for (const scenario of ["unknown", "pending", "failed"]) {
        await recover(route, scenario);
      }
    }
  }
  await review();
  await historyAndDefaults();
  assert.deepEqual(errors, []);
  console.log(
    engine.name(),
    "12 recovery journeys, review privacy, history and defaults passed",
  );
} finally {
  await browser.close();
  await server.close();
}

async function recover(route, scenario) {
  const chapter = route === "chapter";
  await page.goto(base + "#" + route);
  await page.locator(".expression").selectOption("dialogue");
  await page.locator(".inheritance summary").click();
  await section.selectOption("composition");
  await component.selectOption("narration");
  await simulation.selectOption(scenario);
  const link = page.url();
  await action.press("Enter");
  assert.equal(page.url(), link);

  // Interrupt a delivery. Reopening that example should never repeat the first press.
  await page.reload();
  await verifyStart(chapter, scenario);
  await action.press("Enter");
  const expected = {
    unknown: "Check delivery",
    pending: "Finish delivery",
    failed: chapter ? "Retry reply" : "Retry submission",
  };
  assert.equal(await action.innerText(), expected[scenario]);
  await action.press("Space");
  const attempts = scenario === "failed" ? "2" : "1";
  assert.equal(page.url(), link);
  if (chapter) {
    assert.equal(
      await page.locator(".record span").innerText(),
      "Edits 1 · Reply attempts " + attempts,
    );
    assert.match(
      await page.locator(".editor .status").innerText(),
      /Maya received/,
    );
    return;
  }
  assert.deepEqual(await page.locator(".submission dd").allInnerTexts(), [
    "1",
    attempts,
  ]);
  await action.press("Enter");
  await verifyReview("composition");
  assert.equal(page.url(), link);
  await page.locator(".inheritance summary").click();
  await component.selectOption("continuity");
  const reviewLink = page.url();
  await note.fill("Friday handover checked");
  await action.press("Enter");
  await page.locator(".restart").waitFor();
  assert.equal(page.url(), reviewLink);
  await page.reload();
  await verifyStart(false, scenario);
  for (let i = 0; i < 3; i++) await action.press("Enter");
  await verifyReview("continuity");
  await action.press("Enter");
  await page.locator(".restart").press("Enter");
  await verifyStart(false, scenario);
  assert.equal(page.url(), reviewLink);
}

async function verifyStart(chapter, scenario) {
  assert.equal(await simulation.inputValue(), scenario);
  assert.equal(await page.locator(".expression").inputValue(), "dialogue");
  assert.equal(
    await page.locator(".panels").getAttribute("data-expression"),
    "composition",
  );
  const local = chapter ? page.locator(".bless-diff") : action;
  assert.equal(await local.getAttribute("data-bless-expression"), "narration");
  if (chapter) {
    assert.equal(await page.locator(".record").count(), 0);
    assert.match(await page.locator(".manuscript").innerText(), /Revision 4/);
    return;
  }
  assert.equal(await page.locator(".submission dl").count(), 0);
  assert.equal(await action.innerText(), "Save and submit");
}

async function verifyReview(mode) {
  assert.equal(await note.inputValue(), "");
  assert.equal(
    await page.locator(".bless-approval").getAttribute("data-bless-expression"),
    mode,
  );
  assert.equal(
    await action.getAttribute("data-bless-expression"),
    "composition",
  );
}

async function review() {
  await page.goto(base + "?approval=narration#timesheet");
  await note.fill("Private review");
  await page.locator(".review .inspect").press("Enter");
  await page.locator("dialog[open] footer button").press("Enter");
  await page.locator("textarea:focus").waitFor();
  assert.equal(await note.inputValue(), "Private review");
  assert.equal(page.url(), base + "?approval=narration#timesheet");
  await page.reload();
  assert.equal(await note.inputValue(), "");
  assert.equal(
    await page.locator(".bless-approval").getAttribute("data-bless-expression"),
    "narration",
  );
}

async function historyAndDefaults() {
  await page.goto(
    base + "?section=other&button=dialogue&scenario=other&diff=other#chapter",
  );
  assert.equal(await simulation.inputValue(), "failed");
  assert.equal(page.url(), base + "#chapter");
  await simulation.selectOption("pending");
  await page.locator(".inheritance summary").click();
  await section.selectOption("composition");
  await component.selectOption("dialogue");
  const link = page.url();
  await page.locator("main a[href='#explore']").click();
  await page.waitForURL(base + "#explore");
  await page.goBack();
  await simulation.waitFor();
  assert.equal(page.url(), link);
  assert.equal(await simulation.inputValue(), "pending");
  assert.equal(
    await page.locator(".bless-diff").getAttribute("data-bless-expression"),
    "dialogue",
  );
  await page.locator(".inheritance summary").click();
  await component.selectOption({ index: 0 });
  await section.selectOption({ index: 0 });
  await simulation.selectOption("failed");
  assert.equal(page.url(), base + "#chapter");
}
