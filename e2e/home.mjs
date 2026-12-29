import assert from "node:assert/strict";
import { ready } from "./site.mjs";

export async function checkHome(browser, base) {
  for (const id of [false, true]) {
    for (const [width, height] of [
      [320, 640],
      [768, 840],
      [1366, 840],
    ]) {
      const page = await browser.newPage({
        viewport: { width, height },
        hasTouch: width <= 768,
        colorScheme: "dark",
      });
      try {
        await checkJourneys(page, base, id, width <= 768);
        if (width === 320) await checkDelivery(page, id);
      } finally {
        await page.close();
      }
    }
  }
}

async function checkJourneys(page, base, id, touch) {
  const home = base + (id ? "/id/" : "/");
  await page.goto(home);
  await ready(page);
  await page.evaluate(() => document.fonts.ready);
  const install = page.getByRole("link", { name: id ? "Mulai" : "Get started", exact: true });
  const demo = page.getByRole("button", { name: id ? "Coba komponen" : "Try a component" });
  const all = page.getByRole("link", { name: id ? "Semua komponen" : "All components", exact: true });
  assert.equal(await all.getAttribute("href"), id ? "/id/components/" : "/components/");
  for (const item of [install, demo]) {
    const box = await item.boundingBox();
    assert.ok(
      box && box.y >= 0 && box.y + box.height <= page.viewportSize().height,
      JSON.stringify(box),
    );
    assert.ok(box.height >= (touch ? 44 : 32));
  }
  assert.equal(await page.evaluate(() => scrollY), 0);
  await install.press("Enter");
  await page.waitForURL(home + "guide/install");
  await ready(page);
  await page.goBack();
  await ready(page);
  await demo.press("Enter");
  const region = page.getByRole("region", { name: id ? /Apa yang terjadi/ : /What happens/ });
  await focused(region);
  const top = (await region.boundingBox()).y;
  assert.ok(top >= (touch ? 0 : 64) && top < 120, `demo clears the header at ${top}`);
  await page.keyboard.press("Tab");
  const expression = page.getByRole("combobox", { name: id ? "Ekspresi" : "Expression" });
  await focused(expression);
  assert.equal(await expression.inputValue(), "continuity");
  await expression.selectOption("dialogue");
  await page.getByRole("checkbox").uncheck();
  await page.reload();
  await ready(page);
  assert.equal(await expression.inputValue(), "dialogue");
  assert.equal(await page.getByRole("checkbox").isChecked(), false);

  const nav = page.locator(".VPNavBar");
  const appearance = nav.getByRole("button", { name: id ? "Tampilan, Megumi" : "Appearance, Megumi" });
  await appearance.press("Enter");
  const current = nav.getByRole("button", { name: "Megumi", exact: true });
  await focused(current);
  assert.equal(await current.getAttribute("aria-pressed"), "true");
  await page.emulateMedia({ forcedColors: "active" });
  assert.equal(await current.evaluate((el) => getComputedStyle(el).textDecorationStyle), "double");
  await page.keyboard.press("ArrowDown");
  await focused(nav.getByRole("button", { name: "Michiru" }));
  await page.keyboard.press("Home");
  await page.keyboard.press("Tab");
  await focused(nav.getByRole("button", { name: "Utaha", exact: true }));
  await page.emulateMedia({ forcedColors: "none" });
  await page.keyboard.press("Escape");
  await focused(appearance);
  if (touch) {
    await appearance.tap();
    await nav.getByRole("button", { name: "Utaha", exact: true }).tap();
    await nav.getByRole("button", { name: id ? "Senja" : "Golden hour" }).tap();
    await nav.getByRole("button", { name: "Narration" }).tap();
    assert.equal(await expression.inputValue(), "dialogue", "keep the shared section override");
    await nav.getByRole("switch").tap();
    const menu = nav.locator(".VPNavBarHamburger");
    await menu.tap();
    await focused(nav.locator("#VPNavScreen a").first());
    assert.ok(await nav.locator("#appearance-panel").isHidden());
    const catalog = nav.getByRole("link", { name: id ? "Komponen" : "Components", exact: true });
    assert.equal(await catalog.getAttribute("href"), id ? "/id/components/" : "/components/");
  } else {
    await nav.getByRole("button", { name: id ? "Ganti bahasa" : "Change language" }).press("Enter");
  }
  await nav.getByRole("link", { name: id ? "English" : "Bahasa Indonesia" }).press("Enter");
  await page.waitForURL(base + (id ? "/" : "/id/"));
  await ready(page);
  if (touch) {
    assert.equal(await page.getByRole("combobox").inputValue(), "narration");
    for (const [name, value] of [
      ["palette", "utaha"],
      ["theme", "golden"],
      ["motion", "calm"],
    ]) {
      assert.equal(await page.locator("html").getAttribute("data-" + name), value);
    }
  }
  await page.goBack();
  await ready(page);
  assert.equal(await expression.inputValue(), "dialogue");
  assert.equal(await page.getByRole("checkbox").isChecked(), false);
  await expression.selectOption("");
  assert.equal(await expression.inputValue(), touch ? "narration" : "continuity");
  assert.equal(new URL(page.url()).searchParams.has("expression"), false);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
}

async function checkDelivery(page, id) {
  const example = page.locator(".example");
  const action = example.locator(".bless-button");
  const status = example.getByRole("status");
  const expression = page.getByRole("combobox");
  const motion = page.getByRole("checkbox");
  const timesheet = page.getByRole("button", { name: id ? "Jam kerja" : "Timesheet", exact: true });
  const chapter = page.getByRole("button", { name: id ? "Bab" : "Chapter", exact: true });
  await chapter.press("Enter");
  await action.press("Enter");
  await page.keyboard.press("Enter");
  await timesheet.press("Enter");
  assert.match(await example.getByRole("heading").innerText(), /Rina.*23.*16/);
  await action.press("Enter");
  await example.locator('[aria-busy="true"]').waitFor({ state: "detached" });
  assert.match(await status.innerText(), id ? /belum sampai ke Bayu/ : /Bayu didn’t receive/);
  await chapter.press("Enter");
  assert.match(
    await status.innerText(),
    id ? /Revisi 4 tersimpan.*Maya/ : /Revision 4 saved.*Maya/,
  );
  assert.equal(await action.innerText(), id ? "Coba kirim ulang" : "Retry delivery");
  await example.locator(".inspect").press("Enter");
  await page.keyboard.press("Escape");
  await focused(example.locator(".inspect"));
  await example.locator(".inspect").press("Enter");
  await page.getByRole("dialog").getByRole("button").press("Enter");
  await focused(action);
  assert.equal(await action.getAttribute("data-expression-motion"), "off");
  await animatedWith(action, "none");
  await motion.check();
  await page.emulateMedia({ forcedColors: "active" });
  await motion.focus();
  await page.keyboard.press("Tab");
  await focused(chapter);
  assert.equal(await chapter.evaluate((el) => getComputedStyle(el).outlineStyle), "solid");
  assert.equal(await chapter.evaluate((el) => getComputedStyle(el).borderBottomStyle), "double");
  await page.emulateMedia({ forcedColors: "none" });
  for (const [name, cue] of Object.entries({
    continuity: "bless-follow",
    composition: "bless-frame",
    dialogue: "bless-answer",
    narration: "bless-read",
  })) {
    await expression.selectOption(name);
    await chapter.focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await focused(action);
    for (const element of [example, action]) {
      assert.equal(await element.getAttribute("data-bless-expression"), name);
      assert.equal(await element.getAttribute("data-expression-motion"), "on");
      await animatedWith(element, cue);
    }
    assert.equal(await action.innerText(), id ? "Coba kirim ulang" : "Retry delivery");
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await animatedWith(example, "none");
  await animatedWith(action, "none");
  await action.press("Enter");
  await example.locator('[aria-busy="true"]').waitFor({ state: "detached" });
  assert.match(
    await status.innerText(),
    id ? /Maya menerima revisi 4.*tetap pribadi/ : /Maya received revision 4.*still private/,
  );
  await timesheet.press("Enter");
  await action.press("Enter");
  await example.locator('[aria-busy="true"]').waitFor({ state: "detached" });
  assert.match(
    await status.innerText(),
    id ? /Bayu menerima.*23.*tertunda/ : /Bayu received.*23.*pending/,
  );
  await action.press("Enter");
  assert.equal(await action.innerText(), id ? "Minta persetujuan" : "Send for approval");
}

async function focused(locator) {
  assert.ok(await locator.evaluate((el) => el === document.activeElement), String(locator));
}

async function animatedWith(locator, name) {
  assert.equal(await locator.evaluate((el) => getComputedStyle(el, "::after").animationName), name);
}
