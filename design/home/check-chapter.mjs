import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
const page = await browser.newPage({ colorScheme: "dark", reducedMotion: "reduce" });
const errors = [];
const button = (name) => page.getByRole("button", { name, exact: true });
const inspect = button("Inspect Diff");
const dialog = page.getByRole("dialog", { name: "Diff API" });
const diff = page.locator(".bless-diff");
const status = page.locator(".chapter [role=status]");
const expression = page.getByRole("combobox", { name: "Expression", exact: true });
const expressions = ["continuity", "composition", "dialogue", "narration"];
const original = "The train left at six.";
const proposed = "The last train left at six.";
try {
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(server.resolvedUrls.local[0] + "#explore");
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  await page.getByRole("link", { name: /Review Maya’s edit/ }).click();
  await diff.waitFor();
  await focused(page.locator(".chapter h1"));
  await inspect.press("Enter");
  await dialog.waitFor();
  await page.keyboard.press("Escape");
  await focused(inspect);
  for (const [i, mode] of expressions.entries()) {
    await page.setViewportSize({ width: [320, 390, 900, 1280][i], height: 700 });
    await expression.selectOption(mode);
    await scan(mode, "review");
    for (const scenario of ["failed", "unknown"]) {
      for (const accepted of [true, false]) await review(i, scenario, accepted);
    }
  }
  assert.deepEqual(errors, []);
  console.log("16 chapter recoveries and 52 axe and layout scans passed");
} finally {
  await browser.close();
  await server.close();
}

async function review(index, scenario, accepted) {
  const failed = scenario === "failed";
  const action = failed ? "Retry reply" : "Check delivery";
  const choice = accepted ? "accepted" : "declined";
  const mode = expressions[index];
  await expression.selectOption(mode);
  await page.getByLabel("Simulate").selectOption(scenario);
  await button(accepted ? "Apply and reply" : "Decline and reply").press("Enter");
  await focused(button(action));
  assert.equal(await button(failed ? "Check delivery" : "Retry reply").count(), 0);
  assert.match(await status.innerText(), failed ? /didn’t receive/ : /unconfirmed/);
  await verifyDraft(accepted, 1);
  await scan(mode, scenario, choice);
  await page
    .getByLabel("Mood")
    .selectOption(["dark", "golden", "light"][(index + Number(accepted)) % 3]);
  await page.getByLabel("Palette").selectOption({ index: (index * 2 + Number(failed)) % 6 });
  const next = expressions[(index + 1) % 4];
  await expression.selectOption(next);
  await page.getByRole("checkbox").setChecked(accepted);
  assert.equal(await diff.getAttribute("data-bless-expression"), next);
  assert.equal(await diff.getAttribute("data-expression-motion"), accepted ? "on" : "off");
  await inspect.click();
  await dialog.waitFor();
  assert.equal(await dialog.getAttribute("data-bless-expression"), next);
  await scan(next, "reference", choice);
  await button("Return to “" + action + "”").click();
  await focused(button(action));
  await verifyDraft(accepted, 1);
  await page.keyboard.press("Enter");
  await focused(button("Start again"));
  await verifyDraft(accepted, failed ? 2 : 1);
  assert.match(await status.innerText(), /Maya received your decision.*revision 4/);
  await scan(next, "delivered", choice);
  await button("Start again").press("Enter");
  await focused(button("Apply and reply"));
  assert.equal(await page.locator(".record").count(), 0);
  assert((await page.locator(".manuscript p").first().innerText()).startsWith(original));
}

async function verifyDraft(accepted, attempts) {
  const line = await page.locator(".manuscript p").first().innerText();
  assert(line.startsWith(accepted ? proposed : original));
  assert.equal(
    await page.locator(".manuscript .byline span").innerText(),
    accepted ? "Private draft 5" : "Revision 4",
  );
  assert.deepEqual(await diff.locator("td").allTextContents(), [original, proposed]);
  assert.equal(
    await page.locator(".record strong").innerText(),
    accepted ? "Suggestion accepted" : "Suggestion declined",
  );
  assert.equal(
    await page.locator(".record span").innerText(),
    "Edits " + Number(accepted) + " · Reply attempts " + attempts,
  );
}

async function focused(locator) {
  await page.waitForFunction((el) => el === document.activeElement, await locator.elementHandle());
}
async function scan(...context) {
  const issues = await page.evaluate(async () => {
    const violations = (await window.axe.run()).violations.map((v) => [
      v.id,
      v.nodes[0].target,
      v.nodes[0].failureSummary,
    ]);
    for (const el of document.querySelectorAll("html,.editor,.api-note,.bless-diff__scroll")) {
      if (el.scrollWidth > el.clientWidth) violations.push(el.tagName + " overflow");
    }
    return violations;
  });
  if (issues.length) errors.push([...context, issues]);
}
