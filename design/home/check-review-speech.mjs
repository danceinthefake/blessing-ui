// Use a dedicated desktop running Orca with logging enabled. See design/review-speech.md.
import assert from "node:assert/strict";
import { openSync, closeSync, fstatSync, readSync } from "node:fs";
import { chromium } from "playwright";
import { start } from "./serve.mjs";
import { shiftsFor, weeks } from "./weeks.ts";

const log = process.env.ORCA_DEBUG_LOG;
assert(log, "Set ORCA_DEBUG_LOG to the isolated Orca session’s debug file.");
const file = openSync(log, "r");
const server = await start();
const issues = [];

async function trial(page, layout, week, lang) {
  const id = lang === "id";
  const limit = layout === "b" ? 360 : week === 16 ? 260 : 560;
  const params = new URLSearchParams({
    task: "review",
    layout,
    week,
    lang,
    limit,
  });
  const pending = id ? "Menunggu persetujuan." : "Approval pending.";
  const checks = page.getByRole("checkbox");
  const key = (name) => page.keyboard.press(name);
  const context = [layout, week, lang].join(" ");
  page.on("pageerror", (error) =>
    issues.push({ context, error: error.message }),
  );
  await page.goto(server.resolvedUrls.local[0] + "session.html?" + params);
  await checks.first().waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(900);
  // Start in the document, outside the controls, rather than in Chrome's address bar.
  await page.locator("h1").click();
  await page.waitForTimeout(650);

  async function observe(step, keys, phrases = [], completed = false) {
    const offset = fstatSync(file).size;
    for (const k of keys) await key(k);
    await page.waitForTimeout(850);
    const bytes = Buffer.alloc(fstatSync(file).size - offset);
    readSync(file, bytes, 0, bytes.length, offset);
    const speech = bytes
      .toString()
      .split("\n")
      .filter((line) => line.includes("SPEECH OUTPUT:"))
      .join("\n");
    for (const phrase of [...phrases, pending]) {
      const count = speech.split(phrase).length - 1;
      const wanted = phrase === pending && !completed ? 0 : 1;
      if (count !== wanted)
        issues.push({ context, step, phrase, count, wanted });
    }
    if (completed && speech.indexOf(pending) < speech.indexOf("'checked'")) {
      issues.push({
        context,
        step,
        error: "Completion preceded the checkbox state",
      });
    }
  }

  const changed = shiftsFor(week, id).filter((row) => row.reason);
  for (const [i, row] of changed.entries()) {
    const hours = id
      ? `Dari ${row.before} menjadi ${row.after} jam.`
      : `From ${row.before} to ${row.after} hours.`;
    // Inline cells also have a spoken row header. Count the day with its change.
    const delta = row.after - row.before;
    const change = `${row.day} ${delta > 0 ? "+" : "−"}${Math.abs(delta)} ${id ? "jam" : "h"}`;
    await observe(row.day, ["Tab"], [change, hours, row.reason]);
    assert(await checks.nth(i).evaluate((el) => document.activeElement === el));
    await observe("check " + row.day, ["Space"], ["'checked'"], i === 1);
  }
  await observe("undo", ["Space"], ["'not checked'"]);
  await observe("check and immediately undo", ["Space", "Space"]);
  assert.equal(await checks.last().isChecked(), false);
  await observe("check again", ["Space"], ["'checked'"], true);
  console.log(context, issues.length, "issues so far");
}

try {
  for (const lang of ["en", "id"])
    for (const week of weeks)
      for (const layout of ["a", "b"]) {
        // A fresh window keeps Orca from losing document focus on a reload.
        const browser = await chromium.launch({
          headless: false,
          executablePath: process.env.CHROMIUM_PATH,
          args: ["--force-renderer-accessibility"],
        });
        try {
          await trial(
            await browser.newPage({ reducedMotion: "reduce" }),
            layout,
            week,
            lang,
          );
        } finally {
          await browser.close();
        }
      }
  assert.deepEqual(issues, []);
} finally {
  closeSync(file);
  await server.close();
}
