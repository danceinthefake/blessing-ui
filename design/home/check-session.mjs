import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { start } from "./serve.mjs";
import { expressions } from "./settings.ts";
import { copy } from "../pilot/copy.ts";

const server = await start();
const browser = await chromium.launch();
const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
let scans = 0;
async function audit(page) {
  await page.addScriptTag({ path: axe });
  await page.evaluate(() => document.fonts.ready);
  assert.deepEqual(
    await page.evaluate(async () =>
      (await window.axe.run()).violations.map((v) => [v.id, v.nodes[0].target]),
    ),
    [],
  );
  assert(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <= innerWidth &&
        [...document.querySelectorAll("article,.note,select,button,a")].every(
          (el) =>
            !el.offsetWidth ||
            (el.scrollWidth <= el.clientWidth &&
              (el.matches("article") ||
                (el.offsetHeight >= 44 && el.offsetWidth >= 44))),
        ),
    ),
    page.url(),
  );
  scans++;
}

try {
  const context = await browser.newContext({
    viewport: { width: 1100, height: 900 },
  });
  context.setDefaultTimeout(6000);
  const errors = [];
  context.on("weberror", (e) => errors.push(e.error().message));
  const setup = await context.newPage();
  await setup.goto(server.resolvedUrls.local[0] + "session.html");
  const choose = (name, value) =>
    setup.getByRole("combobox", { name }).selectOption(value);
  await setup.locator("main").waitFor();
  assert.match(
    await setup.getByRole("link", { name: /first table/i }).innerText(),
    /table B\s+16–22 May/,
  );
  for (const control of await setup.locator("select,a").all()) {
    await setup.keyboard.press("Tab");
    assert(await control.evaluate((el) => el === document.activeElement));
  }
  await audit(setup);
  await choose("Task language", "id");
  await choose("Delivery Expression", "dialogue");
  await choose("Table limit", "560");
  await choose("First table", "a");
  await choose("First week", "23");
  await setup.reload();
  await setup.locator("main").waitFor();
  assert.deepEqual(
    await setup
      .locator("select")
      .evaluateAll((fields) => fields.map((el) => el.value)),
    ["id", "dialogue", "560", "a", "23"],
  );
  for (const first of ["a", "b"]) {
    await choose("First table", first);
    for (const week of ["16", "23"]) {
      await choose("First week", week);
      const pair = await setup
        .locator('a[href*="task=review"]')
        .evaluateAll((links) =>
          links.map((link) => {
            const params = new URL(link.href).searchParams;
            return [params.get("layout"), params.get("week")];
          }),
        );
      assert.deepEqual(pair, [
        [first, week],
        [first === "a" ? "b" : "a", week === "16" ? "23" : "16"],
      ]);
    }
  }
  await setup.setViewportSize({ width: 320, height: 900 });
  await audit(setup);

  async function open(name) {
    const [page] = await Promise.all([
      context.waitForEvent("page"),
      setup.getByRole("link", { name }).press("Enter"),
    ]);
    await page.getByRole("main").waitFor();
    assert(await page.evaluate(() => !window.opener && !document.referrer));
    return page;
  }

  for (const lang of ["en", "id"]) {
    const id = lang === "id";
    await choose("Task language", lang);
    for (const limit of ["260", "360", "560"]) {
      await choose("Table limit", limit);
      const order = id ? ["b", "a"] : ["a", "b"];
      await choose("First table", order[0]);
      for (const start of [16, 23]) {
        await choose("First week", String(start));
        for (const [index, layout] of order.entries()) {
          const week = index === 0 ? start : start === 16 ? 23 : 16;
          const page = await open(index ? /second table/i : /first table/i);
          const url = page.url();
          assert.equal(new URL(url).searchParams.get("layout"), layout);
          assert.equal(new URL(url).searchParams.get("week"), String(week));
          assert.equal(
            await page.locator("article strong").innerText(),
            `Rina, ${week}–${week + 6} ${id ? "Mei" : "May"}`,
          );
          const totals = await page.locator("tfoot td").allInnerTexts();
          assert.deepEqual(
            totals.slice(0, 2),
            Array(2).fill(id ? "22 jam" : "22 h"),
          );
          const expected =
            week === 16
              ? id
                ? [/Rab −1 jam.*makan siang/s, /Jum \+1 jam.*kunci/s]
                : [/Wed −1 h.*lunch/s, /Fri \+1 h.*keys/s]
              : id
                ? [/Sel \+1 jam.*kiriman/s, /Kam −1 jam.*tutup/s]
                : [/Tue \+1 h.*delivery/s, /Thu −1 h.*closed/s];
          assert.equal(await page.locator("html").getAttribute("lang"), lang);
          assert.equal(await page.getByRole("table").count(), 1);
          assert.equal(
            await page.locator("article").evaluate((el) => el.offsetWidth),
            Number(limit),
          );
          assert.equal(
            await page.locator("tbody td[colspan]").count(),
            layout === "b" ? 2 : 0,
          );
          assert.equal(await page.locator("button,a,select,h2,h3").count(), 0);
          assert.doesNotMatch(
            (await page.title()) + (await page.locator("main").innerText()),
            /two|dua |of 2|dari 2|still 22/i,
          );
          const checks = page.getByRole("checkbox");
          const status = page.getByRole("status");
          assert.equal(await checks.count(), 2);
          assert.equal(await status.innerText(), "");
          await audit(page);

          for (const i of [0, 1]) {
            await page.keyboard.press("Tab");
            assert(
              await checks
                .nth(i)
                .evaluate((el) => el === document.activeElement && !el.checked),
            );
            assert.match(
              await checks.nth(i).locator("..").innerText(),
              expected[i],
            );
            await page.keyboard.press("Space");
            assert.equal(!!(await status.innerText()), i === 1);
            await page.setViewportSize({
              width: i === 0 ? 320 : 1100,
              height: 900,
            });
            if (layout === "a") {
              await page.locator(".below").waitFor({
                state: i === 0 || limit === "260" ? "visible" : "detached",
              });
            }
            assert(
              await checks
                .nth(i)
                .evaluate((el) => el === document.activeElement && el.checked),
            );
            assert.equal(
              await page.getByRole("checkbox", { checked: true }).count(),
              i + 1,
            );
            if (i === 0) await audit(page);
          }
          assert.match(
            await status.innerText(),
            id ? /Menunggu persetujuan/ : /Approval pending/,
          );
          await checks.first().press("Space");
          assert.equal(await status.innerText(), "");
          assert.equal(page.url(), url);
          await page.reload();
          await checks.first().waitFor();
          assert.equal(
            await page.getByRole("checkbox", { checked: true }).count(),
            0,
          );
          await page.close();
        }
      }
    }
    for (const expression of expressions) {
      await choose("Delivery Expression", expression);
      for (const payroll of [false, true]) {
        const page = await open(payroll ? /payroll task/ : /writer task/);
        const url = page.url();
        const text = copy(payroll, id);
        await page.setViewportSize({ width: 360, height: 900 });
        assert.equal(await page.locator("html").getAttribute("lang"), lang);
        assert.equal(
          await page.locator("article").getAttribute("data-bless-expression"),
          expression,
        );
        assert.equal(
          await page.locator("select,.simulation,[data-counts],a").count(),
          0,
        );
        assert.doesNotMatch(
          url + (await page.title()),
          /late|rejected|receipt|failure/i,
        );
        await page.keyboard.press("Tab");
        const button = page.locator("button.primary");
        assert.equal(await button.innerText(), text.apply);
        for (const stage of [
          "unknown",
          "unresolved",
          ...(payroll ? ["failed"] : []),
          "received",
        ]) {
          assert(await button.evaluate((el) => document.activeElement === el));
          await page.keyboard.press("Enter");
          await page.locator('article[data-stage="' + stage + '"]').waitFor();
          if (stage === "unresolved") await audit(page);
          if (stage === "failed")
            assert.equal(await button.innerText(), text.retry);
        }
        assert.equal(await page.getByRole("status").innerText(), text.received);
        assert.equal(page.url(), url);
        await page.close();
      }
    }
  }
  const project = await open(/developer task/);
  assert.equal(
    await project.getByRole("main").locator("h2").first().innerText(),
    "Friday handover",
  );
  assert.deepEqual(
    await project.getByRole("main").locator("dd").allTextContents(),
    ["Night", "Izumi", "narration", "Off", "7rem", "Expanded", "Enabled"],
  );
  const [download] = await Promise.all([
    project.waitForEvent("download", { timeout: 30000 }),
    project.getByRole("button", { name: /Download starter/ }).click(),
  ]);
  assert.equal(await download.failure(), null);
  assert.equal(download.suggestedFilename(), "reading-list.tar.gz");
  assert.deepEqual(errors, []);
  console.log(
    "24 table views, 16 delivery journeys, one handover download and",
    scans,
    "axe scans passed",
  );
} finally {
  await browser.close();
  await server.close();
}
