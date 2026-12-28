import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { expressions } from "./expression.ts";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (["warning", "error"].includes(msg.type())) errors.push(msg.text());
  });
  const response = await page.goto(server.resolvedUrls.local[0]);
  assert.match(await response.text(), /Team projects/);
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
  await button("Block").click();
  const block = page.locator(".block-demo");
  const region = block.getByRole("region");
  const preview = block.getByRole("group");
  const attr = async (el) => el.getAttribute("data-bless-expression");
  const retry = button("Reload projects");
  const status = region.locator(".states__status");
  const announcement = region.getByRole("status");
  const emptyTitle = region.locator(".bless-empty__title");
  const skeleton = region.locator(".bless-skeleton").first();
  const back = async (target) => {
    await button("Pilot API reference").click();
    await button("Back to example").click();
    await focused(target);
  };
  assert.equal(await button("Error").getAttribute("aria-pressed"), "true");
  await back(retry);
  await button("Error").click();
  assert.equal(await button("Error").getAttribute("aria-pressed"), "true");
  await retry.focus();
  for (const name of expressions) {
    await choose(name);
    await focused(retry);
    assert.equal(await attr(preview), name);
    assert.equal(await attr(retry), name);
    assert.equal(await attr(button("Error")), name);
  }
  await page.selectOption("#section", { index: 3 });
  await page.selectOption("#component", { index: 2 });
  await page.selectOption("#override", { index: 2 });
  assert.equal(await attr(block), "composition");
  assert.equal(await attr(retry), "dialogue");
  assert.equal(await block.getAttribute("data-expression-motion"), "off");
  assert.equal(await retry.getAttribute("data-expression-motion"), "on");
  await retry.focus();
  await press("Enter");
  await focused(region);
  assert.equal(await status.innerText(), "Loading projects…");
  assert.equal(await region.locator("[aria-busy=true]").count(), 1);
  await choose("continuity");
  await skeleton.waitFor();
  assert.equal(await attr(skeleton), "dialogue");
  await region.getByText("Fields Chronicle").waitFor();
  await focused(region);
  assert.equal(await status.innerText(), "3 projects loaded");
  assert.equal(await region.locator("[aria-busy=true]").count(), 0);
  assert.equal(await attr(region.locator("li").first()), "dialogue");
  assert.deepEqual(await region.locator("li").allInnerTexts(), [
    "Blessing Software",
    "cherry blessing",
    "Fields Chronicle",
  ]);
  await announcement.filter({ hasText: "3 projects loaded" }).waitFor({ state: "attached" });
  await back(region);

  await button("Error").click();
  await retry.click();
  await button("Ready").focus();
  await region.getByText("Fields Chronicle").waitFor();
  await focused(button("Ready"));
  await button("Error").click();
  await retry.click();
  await button("Empty").click();
  await page.waitForTimeout(1050);
  await focused(button("Empty"));
  assert.equal((await announcement.textContent()).trim(), "No projects yet");
  assert.equal(await emptyTitle.innerText(), "No projects yet");
  assert.equal(await region.locator(".bless-skeleton, li, button").count(), 0);
  for (const control of ["#section", "#component", "#override"])
    await page.selectOption(control, { index: 0 });

  await button("Ready").click();
  const cue = () =>
    region.locator("ul").evaluate((el) => getComputedStyle(el, "::after").animationName);
  const cues = ["bless-follow", "bless-frame", "bless-answer", "bless-read"];
  for (const [i, name] of expressions.entries()) {
    await choose(name);
    assert.equal(await cue(), cues[i]);
    assert.equal(await region.locator('li[data-expression-motion="off"]').count(), 3);
  }
  const motion = page.getByRole("switch", { name: "Application motion" });
  await motion.click();
  assert.equal(await cue(), "none");
  await motion.click();
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  assert.equal(await cue(), "none");
  await button("Loading").click();
  await skeleton.waitFor();
  assert.equal(await skeleton.evaluate((el) => getComputedStyle(el).animationName), "none");
  assert.equal(
    await button("Loading")
      .locator(".bless-skew__inner")
      .evaluate((el) => getComputedStyle(el).textDecorationLine),
    "underline",
  );
  await page.emulateMedia({ reducedMotion: "no-preference", forcedColors: "none" });

  for (const lang of [0, 1]) {
    await page.click(".appearance");
    await page.getByLabel("Scene language").selectOption({ index: lang });
    await page.selectOption("#mood", lang ? "dark" : "light");
    await page.click(".done:visible");
    const states = lang
      ? ["Memuat", "Kosong", "Gagal", "Siap"]
      : ["Loading", "Empty", "Error", "Ready"];
    const content = lang
      ? ["Memuat proyek…", "Belum ada proyek", "Muat ulang proyek", "3 proyek dimuat"]
      : ["Loading projects…", "No projects yet", "Reload projects", "3 projects loaded"];
    for (const [i, state] of states.entries()) {
      await button(state).click();
      if (i === 0) await skeleton.waitFor();
      for (const name of expressions) {
        await choose(name);
        for (const width of [260, 460, 1280]) {
          await page.setViewportSize({ width, height: 900 });
          assert(
            await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
            [width, name, state].join(" "),
          );
          const visible = [status, emptyTitle, region.getByRole("button"), status][i];
          assert(await visible.isVisible(), state);
          assert.equal((await visible.innerText()).trim(), content[i]);
          assert.equal(await button(state).getAttribute("aria-pressed"), "true");
          await checkTargets(block, 32, i === 2 ? 5 : 4);
          await axe();
        }
      }
    }
  }
  const touch = await browser.newPage({ hasTouch: true, viewport: { width: 260, height: 850 } });
  touch.setDefaultTimeout(4000);
  touch.on("pageerror", (error) => errors.push(error.message));
  await touch.goto(server.resolvedUrls.local[0]);
  await touch.waitForSelector("html[data-ready]");
  const tap = (name) => touch.getByRole("button", { name, exact: true }).tap();
  await tap("Block");
  for (const name of expressions) {
    await touch.locator('[data-choice="' + name + '"]').tap();
    await tap("Error");
    await checkTargets(touch.locator(".block-demo"), 44, 5);
    await tap("Reload projects");
    await tap("Empty");
    assert.equal(await touch.locator(".states .bless-empty__title").innerText(), "No projects yet");
  }
  await touch.close();
  assert.deepEqual(errors, []);
  console.log(
    "96 bilingual block layouts and axe cases, retry, focus, interruption, motion, forced colors and touch passed",
  );
} finally {
  await browser.close();
  await server.close();
}

async function checkTargets(block, min, count) {
  const sizes = await block
    .locator("button")
    .evaluateAll((els) =>
      els.map((el) => [el.offsetWidth, el.offsetHeight, el.scrollWidth - el.clientWidth]),
    );
  assert.equal(sizes.length, count);
  for (const [w, h, overflow] of sizes)
    assert(w >= min && h >= min && overflow <= 1, [w, h, overflow].join(" "));
}
