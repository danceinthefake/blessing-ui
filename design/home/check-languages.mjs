import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
const page = await browser.newPage({
  reducedMotion: "reduce",
  viewport: { width: 1280, height: 900 },
});
const errors = [];
const select = (name, value) =>
  page.getByRole("combobox", { name, exact: true }).selectOption(value);
const button = (name) => page.getByRole("button", { name, exact: true });
const frame = page.locator(".panels");
try {
  page.setDefaultTimeout(4000);
  page.on("pageerror", (e) => errors.push(e.message));
  for (const route of ["chapter", "timesheet", "correction"]) {
    await page.goto(server.resolvedUrls.local[0] + "#" + route);
    await frame.waitFor();
    await page.addScriptTag({
      path: createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
    });
    for (const mode of ["continuity", "composition", "dialogue", "narration"]) {
      await select("Expression", mode);
      for (const width of [260, 460]) {
        for (const lang of ["en", "id"]) {
          await select("Panel width", width + "px");
          await select("Block language", lang);
          assert.equal(await frame.getAttribute("lang"), lang);
          assert.deepEqual(
            await frame
              .locator(":scope > *")
              .evaluateAll((nodes) => nodes.map((x) => x.getBoundingClientRect().width)),
            [width, width],
          );
          if (route === "correction") {
            await submit(mode, lang, width);
            continue;
          }
          const actions = frame.locator(".bless-button");
          const chapter = route === "chapter";
          const labels = chapter
            ? {
                en: ["Apply and reply", "Decline and reply"],
                id: ["Terapkan dan balas", "Tolak dan balas"],
              }
            : {
                en: ["Approve 23 h", "Return to Rina"],
                id: ["Setujui 23 jam", "Kembalikan ke Rina"],
              };
          assert.deepEqual(
            (await actions.allTextContents()).map((s) => s.trim()),
            labels[lang],
          );
          const [first, second] = await actions.evaluateAll((nodes) =>
            nodes.map((n) => n.getBoundingClientRect().toJSON()),
          );
          assert(first.bottom <= second.top || first.right <= second.left);
          assert(first.height >= 44 && second.height >= 44);
          await scan([route, mode, width, lang]);
          if (chapter) await recover(lang, width);
          else await review(lang, width);
        }
      }
    }
    await page.setViewportSize({ width: 320, height: 760 });
    await select("Block language", "id");
    await select("Panel width", "460px");
    await scan([route, "mobile"]);
    await page.setViewportSize({ width: 1280, height: 900 });
  }
  assert.deepEqual(errors, []);
  console.log("48 block, language, width and Expression combinations plus 3 mobile checks passed");
} finally {
  await browser.close();
  await server.close();
}
async function switchPreview(lang, width) {
  await select("Block language", lang === "en" ? "id" : "en");
  await select("Panel width", width === 260 ? "460px" : "260px");
}
async function submit(mode, lang, width) {
  const action = frame.locator(".submission button");
  const context = ["correction", mode, width, lang];
  await frame.locator(".submission select").selectOption("pending");
  await scan([...context, "draft"]);
  await action.press("Enter");
  await scan([...context, "pending"]);
  assert((await action.boundingBox()).height >= 44);
  await switchPreview(lang, width);
  const id = lang === "en";
  assert.equal((await action.innerText()).trim(), id ? "Selesaikan simulasi" : "Finish delivery");
  await action.press("Enter");
  assert.deepEqual(await frame.locator(".submission dd").allInnerTexts(), ["1", "1"]);
  await scan([...context, "received"]);
  await action.press("Enter");
  await frame.locator(".bless-approval__buttons button").first().press("Enter");
  await frame.locator(".restart").press("Enter");
  await frame.locator(".submission select").waitFor();
}
async function recover(lang, width) {
  const accepted = width === 260;
  await frame.locator(".editor select").selectOption(accepted ? "failed" : "unknown");
  await frame
    .locator(".decisions button")
    .nth(accepted ? 0 : 1)
    .press("Enter");
  const text = await frame.locator("article p").first().innerText();
  await switchPreview(lang, width);
  assert.equal(await frame.locator("article p").first().innerText(), text);
  const id = lang === "en";
  const reply = accepted
    ? id
      ? "Kirim ulang balasan"
      : "Retry reply"
    : id
      ? "Periksa pengiriman"
      : "Check delivery";
  await button(reply).press("Enter");
  assert.match(
    await frame.locator(".record span").innerText(),
    accepted ? /1 · .* 2$/ : /0 · .* 1$/,
  );
  await button(id ? "Mulai lagi" : "Start again").press("Enter");
}
async function review(lang, width) {
  const field = frame.getByRole("textbox");
  const message = "Sudah saya periksa. 18.00.";
  await field.fill(message);
  await switchPreview(lang, width);
  assert.equal(await field.inputValue(), message);
  await frame
    .locator(".bless-button")
    .nth(width === 260 ? 0 : 1)
    .press("Enter");
  assert((await frame.locator(".bless-approval__note").innerText()).includes(message));
  await select("Block language", lang);
  assert((await frame.locator(".bless-approval__note").innerText()).includes(message));
  await button(lang === "en" ? "Review again" : "Tinjau lagi").press("Enter");
  assert.equal(await field.inputValue(), "");
}
async function scan(context) {
  const issues = await page.evaluate(async () => {
    const problems = (await window.axe.run()).violations.map((v) => [
      v.id,
      v.nodes[0].target,
      v.nodes[0].failureSummary,
    ]);
    for (const el of document.querySelectorAll("html,.toolbar,.panels,.panels *")) {
      if (el.clientWidth && el.scrollWidth > el.clientWidth + 1 && !el.closest("svg,.bless-sr"))
        problems.push([el.className, el.scrollWidth, el.clientWidth]);
    }
    return problems;
  });
  if (issues.length) errors.push([context, issues]);
}
