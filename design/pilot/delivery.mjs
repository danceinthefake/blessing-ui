import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { copy } from "./copy.ts";
import { expressions } from "./expression.ts";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 360, height: 900 }, hasTouch: true });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForSelector("html[data-ready]");
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  page.setDefaultTimeout(4000);
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.clock.pauseAt(new Date("2026-01-01T00:01:00Z"));

  const card = page.locator("article:visible");
  const primary = card.locator(".primary");
  const status = card.getByRole("status");
  const simulation = page.locator(".simulation:visible");
  const button = (name) => page.getByRole("button", { name, exact: true });
  const focus = () => primary.evaluate((node) => node.matches(":focus"));
  const stage = () => card.getAttribute("data-stage");
  const top = () => primary.evaluate((node) => node.offsetTop);
  const enter = () => page.keyboard.press("Enter");
  const wait = (ms = 720) => page.clock.fastForward(ms);
  const counts = async (saves, attempts, checks) => {
    const labels = [
      [saves, "save"],
      [attempts, "attempt"],
    ];
    if (checks) labels.push([checks, "check"]);
    assert.deepEqual(
      await simulation.locator("[data-counts] span").allInnerTexts(),
      labels.map(([n, label]) => n + " " + label + (n === 1 ? "" : "s")),
    );
  };

  for (const id of [false, true]) {
    await button("Appearance").click();
    await page.getByLabel("Scene language").selectOption({ index: Number(id) });
    await button("Done").click();
    for (const payroll of [false, true]) {
      const story = payroll ? "Payroll" : "Chapter review";
      const text = copy(payroll, id);
      await button(story).click();
      for (const expression of expressions) {
        await page.click('[data-choice="' + expression + '"]');
        for (const fault of ["late", "rejected", "offline"]) {
          await simulation.locator("select").selectOption(fault);
          const startTop = await top();
          await primary.press("Enter");
          await wait(360);
          await wait();
          assert.equal(await stage(), "unknown");
          await counts(1, 1, 0);
          for (let i = 1; i <= (fault === "offline" ? 3 : 2); i++) {
            assert(await focus());
            await page.keyboard.down("Enter");
            assert.equal(await stage(), "checking");
            assert.equal(await primary.getAttribute("aria-busy"), "true");
            assert.equal(await top(), startTop);
            await page.keyboard.down("Enter");
            await page.keyboard.down("Space");
            await wait();
            // Cross the transition with keys still down. Only a new press may send.
            await page.keyboard.down("Enter");
            await page.keyboard.up("Enter");
            await page.keyboard.down("Space");
            await page.keyboard.up("Space");
            await counts(1, 1, i);
            assert.equal(await top(), startTop);
            assert(await focus());
            if (i === 1 || fault === "offline") {
              assert.equal(await stage(), "unresolved");
              assert.equal(await card.getByRole("button").count(), 1);
              assert.equal(
                await primary.innerText(),
                id ? "Cek status lagi" : "Check delivery again",
              );
              assert.equal(
                await status.innerText(),
                id ? "Belum ada tanda terima." : "Still no receipt. Check later.",
              );
              assert((await card.locator(".bless-alert").innerText()).includes(text.saved));
            }
            if (fault === "offline" && i === 1) {
              // Axe schedules its own work. Resume time while no lookup is in flight.
              await page.clock.resume();
              const violations = await page.evaluate(async () =>
                (await window.axe.run()).violations.map((v) => v.id),
              );
              await page.clock.pauseAt(new Date((await page.evaluate(() => Date.now())) + 1000));
              assert.deepEqual(violations, []);
              await button(payroll ? "Chapter review" : "Payroll").click();
              await button(story).click();
              await button("Pilot API reference").click();
              await button("Back to example").click();
              assert(await focus());
              assert.equal(await stage(), "unresolved");
            }
          }
          if (fault === "offline") {
            await enter();
            await button("Reset").click();
            await wait(1500);
            assert.equal(await stage(), "review");
            await counts(0, 0, 0);
            continue;
          }
          if (fault === "rejected") {
            assert.equal(await stage(), "failed");
            assert.equal(await status.innerText(), text.failed);
            assert.equal(await primary.innerText(), text.retry);
            await page.keyboard.press(payroll ? "Space" : "Enter");
            await wait();
          }
          assert.equal(await stage(), "received");
          assert.equal(await status.innerText(), text.received);
          await counts(1, fault === "rejected" ? 2 : 1, 2);
          await enter();
        }
      }
    }
  }
  console.log(
    "48 bilingual recovery paths across all Expressions and 16 unresolved axe scans passed",
  );

  // An unanswered decline must never become an accepted edit.
  await button("Chapter review").click();
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await page.selectOption("#override", { index: 2 });
  await simulation.locator("select").selectOption("rejected");
  await button("Tolak dan balas").press("Enter");
  await wait();
  await enter();
  await page.click('[data-choice="dialogue"]');
  await wait();
  assert.equal(await stage(), "unresolved");
  await page.setViewportSize({ width: 260, height: 900 });
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await primary.press("Enter");
  await wait();
  assert.equal(await stage(), "failed");
  await enter();
  await wait();
  assert.equal(await stage(), "received");
  assert.match(await card.innerText(), /Ditolak. Draf tetap sama./);
  await counts(0, 2, 2);
  assert.deepEqual(errors, []);
  console.log("Decline, Expression switch during lookup, forced colors and reduced motion passed");
} finally {
  await browser.close();
  await server.close();
}
