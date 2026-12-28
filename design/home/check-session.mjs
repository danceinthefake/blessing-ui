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
  const session = server.resolvedUrls.local[0] + "session.html";
  await setup.goto(session + "?start=other&writer=0&payroll=4");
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
  const assignments = () =>
    setup.locator('a[href*="case="]').evaluateAll((links) =>
      links.map((link) => {
        const params = new URL(link.href).searchParams;
        return [params.get("task"), params.get("case")];
      }),
    );
  assert.deepEqual(await assignments(), [
    ["writer", "1"],
    ["payroll", "2"],
  ]);
  await choose("First task", "payroll");
  assert.deepEqual(await assignments(), [
    ["payroll", "2"],
    ["writer", "1"],
  ]);
  assert.equal(await setup.getByLabel("Payroll outcome").inputValue(), "2");
  assert.equal(await setup.getByLabel("Writer outcome").inputValue(), "1");
  const codes = ["1", "2", "3"];
  for (const start of ["writer", "payroll"]) {
    await choose("First task", start);
    for (const writer of codes) {
      await choose("Writer outcome", writer);
      for (const payroll of codes) {
        await choose("Payroll outcome", payroll);
        const pair = [
          ["writer", writer],
          ["payroll", payroll],
        ];
        assert.deepEqual(
          await assignments(),
          start === "writer" ? pair : pair.reverse(),
        );
      }
    }
  }
  await choose("Writer outcome", "2");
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
    ["id", "dialogue", "payroll", "3", "2", "560", "a", "23"],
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
          const result = page.locator(".trial > p[aria-hidden=true]");
          const pending = id ? /Menunggu persetujuan/ : /Approval pending/;
          const hours =
            week === 16
              ? [
                  [7, 6],
                  [8, 9],
                ]
              : [
                  [7, 8],
                  [8, 7],
                ];
          assert.equal(await checks.count(), 2);
          assert.equal(await status.innerText(), "");
          async function verifyDays(separate) {
            const visible = await page
              .locator(".note b span")
              .evaluateAll((days) =>
                days.map((day) => day.offsetWidth > 1 && day.offsetHeight > 1),
              );
            assert.deepEqual(visible, [separate, separate]);
            for (const [i, name] of expected.entries()) {
              assert.equal(
                await checks
                  .nth(i)
                  .and(page.getByRole("checkbox", { name }))
                  .count(),
                1,
              );
            }
          }
          await verifyDays(layout === "a" && limit === "260");
          await audit(page);

          for (const i of [0, 1]) {
            await page.keyboard.press("Tab");
            assert(
              await checks
                .nth(i)
                .evaluate((el) => el === document.activeElement && !el.checked),
            );
            const [before, after] = hours[i];
            const phrase = id
              ? `Dari ${before} menjadi ${after} jam.`
              : `From ${before} to ${after} hours.`;
            assert(
              await checks
                .nth(i)
                .and(page.getByRole("checkbox", { name: phrase }))
                .count(),
            );
            await page.keyboard.press("Space");
            if (i === 1) assert.match(await result.innerText(), pending);
            else {
              assert.equal(await result.innerText(), "");
              assert.equal(await status.innerText(), "");
            }
            await page.setViewportSize({
              width: i === 0 ? 320 : 1100,
              height: 900,
            });
            if (layout === "a") {
              await page.locator(".below").waitFor({
                state: i === 0 || limit === "260" ? "visible" : "detached",
              });
            }
            await verifyDays(layout === "a" && (i === 0 || limit === "260"));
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
          await status
            .filter({ hasText: pending })
            .waitFor({ state: "attached" });
          assert.equal(await status.innerText(), await result.innerText());
          await checks.first().press("Space");
          assert.equal(await status.innerText(), "");
          assert.equal(await result.innerText(), "");
          await page.keyboard.press("Space");
          await page.keyboard.press("Space");
          await page.waitForTimeout(500);
          assert.equal(await status.innerText(), "");
          assert.equal(await result.innerText(), "");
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
        const story = payroll ? "payroll" : "writer";
        const text = copy(payroll, id);
        let firstCheck;
        for (const code of codes) {
          await choose(payroll ? "Payroll outcome" : "Writer outcome", code);
          const page = await open(payroll ? /payroll task/ : /writer task/);
          const url = page.url();
          assert.deepEqual(Object.fromEntries(new URL(url).searchParams), {
            task: story,
            lang,
            expression,
            case: code,
          });
          await page.setViewportSize({ width: 360, height: 900 });
          assert.equal(await page.locator("html").getAttribute("lang"), lang);
          const card = page.locator("article");
          assert.equal(
            await card.getAttribute("data-bless-expression"),
            expression,
          );
          assert.equal(
            await page.locator("select,.simulation,[data-counts],a").count(),
            0,
          );
          assert.doesNotMatch(
            url + (await page.title()),
            /late|rejected|offline|receipt|failure/i,
          );
          await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
          await page.clock.pauseAt(new Date("2026-01-01T00:01:00Z"));
          await page.keyboard.press("Tab");
          const button = page.locator("button.primary");
          const stage = async (expected) => {
            assert.equal(await card.getAttribute("data-stage"), expected);
            assert(
              await button.evaluate((el) => document.activeElement === el),
            );
          };
          await stage("review");
          assert.equal(await button.innerText(), text.apply);
          await page.keyboard.press("Enter");
          await page.clock.fastForward(360);
          await page.clock.fastForward(720);
          await stage("unknown");
          const lookup = async () => {
            await page.keyboard.down("Enter");
            await stage("checking");
            await page.clock.fastForward(720);
            // Holding the key across a result must never activate the new action.
            await page.keyboard.down("Enter");
            await page.keyboard.up("Enter");
          };
          await lookup();
          await stage("unresolved");
          const screen = await page.locator("main").innerText();
          firstCheck ??= screen;
          assert.equal(screen, firstCheck);
          if (code === "1") {
            await page.clock.resume();
            await audit(page);
            await page.clock.pauseAt(
              new Date((await page.evaluate(() => Date.now())) + 1000),
            );
          }
          await lookup();
          await stage({ 1: "received", 2: "failed", 3: "unresolved" }[code]);
          const status = page.getByRole("status");
          if (code === "3") {
            await lookup();
            await stage("unresolved");
            assert.equal(await page.locator("main").innerText(), firstCheck);
            assert.equal(await card.getByRole("button").count(), 1);
            assert.equal(
              await button.innerText(),
              id ? "Cek status lagi" : "Check delivery again",
            );
            assert(
              (await card.locator(".bless-alert").innerText()).includes(
                text.saved,
              ),
            );
          }
          await page.clock.resume();
          await audit(page);
          if (code === "2") {
            assert.equal(await status.innerText(), text.failed);
            assert.equal(await button.innerText(), text.retry);
            await page.keyboard.press("Space");
            await stage("sending");
            await page.clock.fastForward(720);
            await stage("received");
          }
          if (code !== "3")
            assert.equal(await status.innerText(), text.received);
          assert.equal(page.url(), url);
          await page.close();
        }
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
    "18 delivery assignments, 24 table views, 48 delivery journeys, one handover download and",
    scans,
    "axe scans passed",
  );
} finally {
  await browser.close();
  await server.close();
}
