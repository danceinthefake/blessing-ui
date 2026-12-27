import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium, firefox } from "playwright";
import { start } from "./serve.mjs";

const engine = process.argv.includes("--firefox") ? firefox : chromium;
const server = await start();
const browser = await engine.launch();
const errors = [];
const page = await browser.newPage({
  viewport: { width: 320, height: 800 },
  ...(engine === chromium
    ? { permissions: ["clipboard-read", "clipboard-write"] }
    : {}),
});
page.setDefaultTimeout(6000);
page.on("pageerror", (error) => errors.push(error.message));
try {
  await page.addInitScript(() => {
    if (location.protocol === "about:") return;
    window.jobs = [];
    Object.defineProperty(navigator.clipboard, "writeText", {
      value: (text) =>
        new Promise((resolve, reject) =>
          window.jobs.push({ text, resolve, reject }),
        ),
    });
    document.addEventListener(
      "copy",
      () => (window.copied = getSelection().toString()),
    );
  });
  for (const route of ["b", "excerpt", "playground"]) await checkSource(route);
  assert.deepEqual(errors, []);
  console.log(
    "Three blocked writes, exact manual copies, four stale replies and three axe scans passed",
  );
} finally {
  await browser.close();
  await server.close();
}

async function checkSource(route) {
  await page.goto("about:blank");
  await page.goto(server.resolvedUrls.local[0] + "#" + route);
  const command = route === "b";
  const region = page.locator(command ? ".command" : ".source");
  const action = region.getByRole("button");
  const source = region.locator("code");
  const initial = command ? "Copy" : "Copy code";
  await action.waitFor();
  if (!command) {
    await checkLateReply(action, "reject", false);
    await checkLateReply(action, "resolve", true);
  }
  const text = await source.textContent();
  if (!command) {
    const imports = [...text.matchAll(/from "([^"]+)"/g)].map((match) => match[1]);
    assert.deepEqual(imports, ["blessing-ui"]);
  }
  const count = await page.evaluate(() => jobs.length);
  await action.press("Enter");
  await action.press("Space");
  assert.equal(await action.getAttribute("aria-disabled"), "true");
  assert.equal(await page.evaluate(() => jobs.at(-1).text), text);
  await page.evaluate(() => jobs.at(-1).reject());
  await region.getByRole("status").waitFor();
  assert.equal(
    await action.innerText(),
    command ? "Select command" : "Select code",
  );
  assert(await action.evaluate((el) => el === document.activeElement));
  await action.press("Space");
  assert.equal(await page.evaluate(() => getSelection().toString()), text);
  await page.keyboard.press("ControlOrMeta+c");
  assert.equal(await page.evaluate(() => window.copied), text);
  if (engine === chromium)
    assert.equal(
      await page.evaluate(() => navigator.clipboard.readText()),
      text,
    );
  await page.evaluate(() => getSelection().removeAllRanges());
  await action.click();
  assert.equal(await page.evaluate(() => getSelection().toString()), text);
  assert.equal(await page.evaluate(() => jobs.length), count + 1);
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await page.addScriptTag({
    path: createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
  });
  assert.deepEqual(
    await page.evaluate(async () =>
      (await axe.run()).violations.map((v) => v.id),
    ),
    [],
  );
  if (command) {
    await page.goto(server.resolvedUrls.local[0] + "#excerpt");
    await page.locator(".lesson").waitFor();
    await page.goBack();
  } else {
    await page.getByRole("button", { name: "Chapter", exact: true }).click();
  }
  await action.waitFor();
  assert.equal(await action.innerText(), initial);
}

async function checkLateReply(action, outcome, undo) {
  await action.click();
  const pick = (name) =>
    page.getByRole("button", { name, exact: true }).press("Enter");
  await pick(undo ? "Chapter" : "Shift handover");
  if (undo) await pick("Shift handover");
  await page.evaluate((outcome) => jobs.at(-1)[outcome](), outcome);
  assert.equal(await action.innerText(), "Copy code");
  assert.equal(
    await page.evaluate(() => document.activeElement.innerText),
    "Shift handover",
  );
}
