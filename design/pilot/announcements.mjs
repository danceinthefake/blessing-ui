// Run in a dedicated desktop session with Orca logging only this browser.
import assert from "node:assert/strict";
import { openSync, closeSync, fstatSync, readSync } from "node:fs";
import { chromium } from "playwright";
import { expressions } from "./expression.ts";
import { copy } from "./copy.ts";
import { start } from "./serve.mjs";

const log = process.env.ORCA_DEBUG_LOG;
assert(log, "Set ORCA_DEBUG_LOG to the isolated Orca session’s debug file.");
const file = openSync(log, "r");
const server = await start();
let page;
const button = (name) => page.getByRole("button", { name, exact: true });
const checkbox = (name) => page.getByRole("checkbox", { name, exact: true });
const key = (name) => page.keyboard.press(name);
const issues = [];
let results = 0;
let context;
try {
  for (const id of [false, true]) {
    for (const expression of expressions) {
      context = [id ? "id" : "en", expression].join(" ");
      // Orca can lose the document focus on a same-tab reload. Start each trial
      // in a fresh window so focus changes and live updates both reach Orca.
      const browser = await chromium.launch({
        headless: false,
        executablePath: process.env.CHROMIUM_PATH,
        args: ["--force-renderer-accessibility"],
      });
      try {
        page = await browser.newPage({ reducedMotion: "reduce" });
        page.setDefaultTimeout(10000);
        page.on("pageerror", (error) => issues.push(error.message));
        await page.goto(server.resolvedUrls.local[0]);
        await page.waitForSelector("html[data-ready]");
        await page.waitForTimeout(900);
        if (id) {
          await page.click(".appearance");
          await page.getByLabel("Scene language").selectOption({ index: 1 });
          await button("Done").click();
        }
        await page.click(`[data-choice="${expression}"]`);
        if (process.argv.includes("--delivery")) {
          await delivery(id);
        } else {
          await review(id, expression);
          await correction(id);
          await handoff(id);
          await records(id);
          await projects(id);
        }
      } finally {
        await browser.close();
      }
      console.log(
        context,
        results,
        "phrases checked so far,",
        issues.length,
        "issues",
      );
    }
  }
  assert.deepEqual(issues, []);
  console.log(results, "phrases each appeared once in Orca speech output");
} finally {
  closeSync(file);
  await server.close();
}

// Ignore the previous focus event. Count phrases, including repeats in one utterance.
async function observe(
  target,
  expected,
  { action = () => key("Enter"), wait = 720, absent = [] } = {},
) {
  await target.focus();
  await page.waitForTimeout(350);
  const offset = fstatSync(file).size;
  await action();
  await page.waitForTimeout(wait);
  const bytes = Buffer.alloc(fstatSync(file).size - offset);
  readSync(file, bytes, 0, bytes.length, offset);
  const speech = bytes
    .toString()
    .split("\n")
    .filter((line) => line.includes("SPEECH OUTPUT:"))
    .join("\n");
  for (const phrase of [...expected, ...absent]) {
    const count = speech.split(phrase).length - 1;
    const wanted = expected.includes(phrase) ? 1 : 0;
    if (count !== wanted) {
      const issue = { context, phrase, count, wanted };
      issues.push(issue);
      console.error(issue);
    }
  }
  results += expected.length;
}

async function review(id, expression) {
  const primary = page.locator("article:visible .primary");
  for (const payroll of [false, true]) {
    await button(payroll ? "Payroll" : "Chapter review").click();
    const text = copy(payroll, id);
    await observe(primary, [text.saved, text.failed], {
      wait: 1750,
      absent: [text.received],
    });
    await observe(primary, [text.received], {
      wait: 1400,
      absent: [text.saved, text.failed],
    });
    // Isolate appearance changes from the focus move that a pointer click would cause.
    const change = (name) =>
      page.locator(`[data-choice="${name}"]`).evaluate((el) => el.click());
    await observe(primary, [], {
      action: () => change(expressions.find((name) => name !== expression)),
      absent: [text.saved, text.failed, text.received],
    });
    await change(expression);
  }
}

async function delivery(id) {
  const primary = page.locator("article:visible .primary");
  const unknown = id ? "Status pengiriman belum diketahui." : "Delivery unknown.";
  const unresolved = id ? "Belum ada tanda terima." : "Still no receipt. Check later.";
  for (const payroll of [false, true]) {
    await button(payroll ? "Payroll" : "Chapter review").click();
    await page.locator(".simulation select:visible").selectOption(payroll ? "rejected" : "late");
    const text = copy(payroll, id);
    await observe(primary, [text.saved, unknown], {
      wait: 1750,
      absent: [text.failed, text.received],
    });
    await observe(primary, [unresolved], {
      wait: 1400,
      absent: [text.saved, text.failed, text.received],
    });
    await observe(primary, [payroll ? text.failed : text.received], {
      wait: 1400,
      absent: [text.saved, unresolved, payroll ? text.received : text.failed],
    });
    if (payroll) {
      await observe(primary, [text.received], {
        wait: 1400,
        absent: [text.saved, text.failed],
      });
    }
  }
}

async function correction(id) {
  await button("Correction").click();
  const submit = page.locator(".correction button[type=submit]");
  await observe(submit, [
    id ? "Masukkan jam bulat dari 1 sampai 24." : "Enter 1 to 24 whole hours.",
  ]);
  await page.locator('input[name="hours"]').fill("9");
  await observe(submit, [
    id
      ? "Saya sudah memeriksa jam kerja."
      : "I checked the hours against the shift.",
  ]);
  assert(
    await page
      .locator('input[name="reviewed"]')
      .evaluate((el) => el.matches(":focus:invalid")),
  );
  await key("Space");
  const note = "Example private detail";
  await page.locator(".correction textarea").fill(note);
  await observe(
    submit,
    [
      id
        ? "Jam kerja Rani akan berubah dari 25 menjadi 9 jam."
        : "Rani’s hours would change from 25 to 9.",
      id ? "Catatan tetap pribadi." : "Note stays private.",
    ],
    { absent: [note] },
  );
}

async function handoff(id) {
  await button("Handoff").click();
  await observe(button(id ? "Kirim revisi 4" : "Send revision 4"), [
    id ? "Kirim revisi 4 ke Maya?" : "Send revision 4 to Maya?",
    id
      ? "Draf 5 dan catatan Anda tetap pribadi."
      : "Draft 5 and your notes stay private.",
  ]);
  await observe(button(id ? "Kirim salinan" : "Send copy"), [
    id
      ? "Maya menerima revisi 4. Belum ada persetujuan."
      : "Maya received revision 4. Approval is still pending.",
  ]);
}

async function records(id) {
  await button("Records").click();
  const day = checkbox(id ? "Pilih 17 Mei" : "Select 17 May");
  const all = checkbox(id ? "Pilih semua tanggal" : "Select all dates");
  const check = id
    ? "17 Mei. Tanyakan jam tambahan kepada Rina"
    : "17 May. Check the extra hour with Rina";
  const action = () => key("Space");
  await observe(
    day,
    [id ? "9 jam tercatat dari 8" : "9 h logged against 8", check],
    { action },
  );
  await observe(
    all,
    [id ? "23 jam tercatat dari 22" : "23 h logged against 22", check],
    { action },
  );
  await observe(
    day,
    [
      id ? "14 jam tercatat dari 14" : "14 h logged against 14",
      id ? "Sesuai jadwal." : "On schedule.",
    ],
    { action, absent: [check] },
  );
}

async function projects(id) {
  await button("Block").click();
  const reload = button(id ? "Muat ulang proyek" : "Reload projects");
  const empty = button(id ? "Kosong" : "Empty");
  const loading = id ? "Memuat proyek" : "Loading projects";
  const ready = id ? "3 proyek dimuat" : "3 projects loaded";
  const none = id ? "Belum ada proyek" : "No projects yet";
  await observe(reload, [loading, ready], { wait: 1800 });
  await observe(empty, [none]);
  await observe(button(id ? "Gagal" : "Error"), [
    id ? "Proyek gagal dimuat" : "Couldn’t load projects",
  ]);
  await observe(reload, [none], {
    action: async () => {
      await key("Enter");
      await empty.press("Enter");
    },
    wait: 1500,
    absent: [ready, loading],
  });
}
