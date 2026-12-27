import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { start } from "./serve.mjs";

const server = await start();
const browser = await chromium.launch();
const page = await browser.newPage({ reducedMotion: "reduce" });
const client = await page.context().newCDPSession(page);
const errors = [];
const action = page.locator(".submission button");
const status = page.locator(".submission [role=status]");
const choice = page.locator(".submission select");
const modes = ["continuity", "composition", "dialogue", "narration"];
try {
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(server.resolvedUrls.local[0] + "#explore");
  await page.getByRole("button", { name: "Approve hours", exact: true }).click();
  await page.getByRole("link", { name: /Submit Rina/ }).click();
  await choice.waitFor();
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
  await client.send("Accessibility.enable");
  for (const [i, mode] of modes.entries()) {
    await page.setViewportSize({ width: [320, 390, 900, 1280][i], height: 800 });
    for (const lang of ["en", "id"]) {
      await page.getByLabel("Block language").selectOption(lang);
      for (const scenario of ["failed", "unknown", "pending"]) {
        await page.locator(".expression").selectOption(mode);
        await exercise(scenario, lang, modes[(i + 1) % 4]);
      }
    }
  }
  assert.deepEqual(errors, []);
  console.log("24 keyboard handoffs, 48 axe scans and accessibility tree checks passed");
} finally {
  await browser.close();
  await server.close();
}

async function exercise(scenario, lang, next) {
  const failed = scenario === "failed";
  const id = lang === "id";
  const reason = await page.locator("blockquote").innerText();
  await choice.selectOption(scenario);
  const heading = page.locator(".submission h2");
  const title = id ? "Koreksi hari Jumat" : "Friday’s correction";
  assert.equal(await heading.innerText(), title);
  assert.equal(await page.locator(".submission dl").count(), 0);
  assert.match(await status.innerText(), id ? /23 jam.*Bayu.*Alasan/ : /Bayu.*23 hours.*reason/);
  await choice.focus();
  await page.keyboard.press("Tab");
  await focused(action);
  await status.evaluate((el) => {
    window.results = [];
    new MutationObserver(() => window.results.push(el.textContent)).observe(el, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  });
  await page.keyboard.press("Enter");
  await focused(action);
  assert.equal(await action.getAttribute("aria-describedby"), await status.getAttribute("id"));
  const recovery = id
    ? {
        pending: ["Selesaikan simulasi", /Pengajuan sedang dikirim/],
        failed: ["Kirim ulang", /Bayu belum menerima/],
        unknown: ["Periksa pengiriman", /Konfirmasi belum diterima/],
      }
    : {
        pending: ["Finish delivery", /Submission in progress/],
        failed: ["Retry submission", /Bayu didn’t receive/],
        unknown: ["Check delivery", /receipt is missing/],
      };
  const [label, explanation] = recovery[scenario];
  assert.equal((await action.innerText()).trim(), label);
  assert.equal(await heading.innerText(), title);
  assert.match(await status.innerText(), explanation);
  const receipt = id ? /Bayu sudah menerima/ : /Bayu received/;
  assert.doesNotMatch(await status.innerText(), receipt);
  await counts("1");
  await scan();
  await page.locator(".expression").selectOption(next);
  await page.locator(".expression").focus();
  for (let i = 0; i < 10; i++) {
    await page.keyboard.press("Tab");
    if (await action.evaluate((el) => el === document.activeElement)) break;
  }
  await focused(action);
  await counts("1");
  assert.equal(await page.evaluate(() => window.results.length), 1);
  await page.keyboard.press("Space");
  await focused(action);
  const attempts = failed ? "2" : "1";
  await counts(attempts);
  assert.equal(await page.evaluate(() => window.results.length), 2);
  assert.equal(await heading.innerText(), title);
  assert.match(await status.innerText(), receipt);
  assert.match(await status.innerText(), id ? /tertunda/ : /pending/);
  await scan();
  await page.keyboard.press("Enter");
  await focused(page.locator(".review textarea"));
  assert.equal(await page.locator("blockquote").innerText(), reason);
  assert.equal(
    await page.locator(".review h2").innerText(),
    id ? "Tinjauan Bayu" : "Bayu’s review",
  );
  assert.deepEqual(await page.locator(".receipt span").allInnerTexts(), [
    id ? "1 koreksi" : "1 correction",
    (id ? "Percobaan kirim " : "Submission attempts ") + attempts,
  ]);
  await page.keyboard.press("Tab");
  const approve = page.locator(".bless-approval__buttons button").first();
  await focused(approve);
  assert.match(await approve.innerText(), /23/);
  if (!failed) await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await focused(page.locator(".restart"));
  assert.match(
    await page.locator(".review [role=status]").innerText(),
    failed ? /payroll|penggajian/i : /resubmit|kembali/,
  );
  await page.keyboard.press("Enter");
  await focused(choice);
  assert.equal(await page.locator(".submission dl").count(), 0);
}
async function counts(attempts) {
  assert.deepEqual(await page.locator(".submission dd").allInnerTexts(), ["1", attempts]);
  assert.match(await page.locator("tfoot td").last().innerText(), /^23 /);
}
async function focused(locator) {
  await page.waitForFunction((el) => document.activeElement === el, await locator.elementHandle());
  assert(
    await locator.evaluate(
      (el) =>
        getComputedStyle(el).outlineStyle !== "none" &&
        el.getBoundingClientRect().bottom > 0 &&
        el.getBoundingClientRect().top < innerHeight,
    ),
  );
}
async function scan() {
  const { nodes } = await client.send("Accessibility.getFullAXTree");
  const live = nodes.filter((n) => n.role.value === "status");
  assert.equal(live.length, 1);
  assert(live[0].properties.some((p) => p.name === "live" && p.value.value === "polite"));
  const result = await page.evaluate(async () =>
    (await window.axe.run()).violations.map((v) => [v.id, v.nodes[0].target]),
  );
  if (result.length) errors.push(result);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
}
