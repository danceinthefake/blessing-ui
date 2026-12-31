import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ready } from "./site.mjs";

export async function checkInstall(browser, base) {
  for (const id of [false, true]) {
    const url = base + (id ? "/id/guide/install" : "/guide/install");
    const page = await browser.newPage({
      viewport: { width: 320, height: 640 },
      hasTouch: true,
    });
    try {
      await page.addInitScript(() => {
        Object.defineProperty(navigator, "clipboard", {
          value: {
            writeText: async (text) => {
              window.copied = text;
            },
          },
        });
      });
      if (!id) await checkEarlyAppearance(page, url, id, "held");
      const response = await checkEarlyAppearance(
        page,
        url,
        id,
        id ? "keyboard" : "tap",
      );
      assert.match(
        await response.text(),
        /class="VPNavBar has-sidebar"/,
        "reserve the sidebar before first paint",
      );
      await page.evaluate(() => document.fonts.ready);
      const first = await page.locator(".first-button button").boundingBox();
      assert.ok(
        first.y + first.height <= 640,
        "fit the first Button on a small phone",
      );
      await checkAppearance(page, id);
      await checkGuideMenu(page, id);
      await checkCommands(page, id);
      await checkExample(page, id);
      if (!id) await checkMotion(page, url);
    } finally {
      await page.close();
    }
  }
}

// Hold the island bundle until the reader has used the server-rendered header.
async function checkEarlyAppearance(page, url, id, input) {
  const gate = Promise.withResolvers();
  await page.route(
    "**/islands/islands.js",
    async (route) => {
      await gate.promise;
      await route.continue();
    },
    { times: 1 },
  );
  const trigger = page.locator(".appearance-trigger");
  const panel = page.locator("#appearance-panel");
  const response = await page.goto(url, { waitUntil: "commit" });
  try {
    await trigger.tap();
    assert.ok(await panel.isVisible());
    assert.equal(
      await panel.getByRole("status").innerText(),
      id ? "Memuat tampilan…" : "Loading appearance…",
    );
    if (input !== "tap") {
      await page.keyboard.press("Escape");
      assert.ok(await panel.isHidden());
    }
    if (input === "keyboard") await trigger.press("Enter");
    if (input === "held") {
      await trigger.hover();
      await page.mouse.down();
    }
  } finally {
    gate.resolve();
  }
  await ready(page);
  if (input === "held") {
    assert.ok(await panel.isHidden(), "honor Escape during loading");
    await page.mouse.up();
  }
  const palette = panel.locator('.palettes [aria-pressed="true"]');
  assert.ok(
    await palette.isVisible(),
    "honor the first activation across startup",
  );
  if (input === "keyboard")
    assert.ok(await palette.evaluate((el) => el === document.activeElement));
  await page.keyboard.press("Escape");
  assert.ok(await panel.isHidden());
  return response;
}

async function checkAppearance(page, id) {
  const trigger = page.locator(".appearance-trigger");
  const panel = page.locator("#appearance-panel");
  await trigger.tap();
  assert.ok(
    await panel
      .getByRole("switch", { name: id ? "Gerak tenang" : "Calm motion" })
      .isVisible(),
  );
  // A fractional translation during the reveal can make a 44px target measure 43.99997px.
  const targets = await panel.evaluate(async (el) => {
    await Promise.all(
      el.getAnimations().map((animation) => animation.finished),
    );
    return Array.from(el.querySelectorAll("button"), (button) => {
      const { width, height } = button.getBoundingClientRect();
      return { name: button.ariaLabel || button.innerText, width, height };
    });
  });
  assert.ok(await panel.evaluate((el) => el.scrollHeight === el.clientHeight));
  for (const { name, width, height } of targets) {
    assert.ok(
      width >= 44 && height >= 44,
      `Appearance target "${name}" measured ${width} × ${height}px`,
    );
  }
  const button = page.locator(".first-button button");
  for (const name of ["Composition", "Dialogue", "Narration", "Continuity"]) {
    await panel.getByRole("button", { name }).tap();
    assert.equal(
      await button.getAttribute("data-bless-expression"),
      name.toLowerCase(),
    );
  }
  await panel.getByRole("button", { name: id ? "Tutup" : "Close" }).tap();
  assert.ok(await trigger.evaluate((el) => el === document.activeElement));
}

async function checkGuideMenu(page, id) {
  const toggle = page.locator(".VPNavBarHamburger");
  const menu = page.locator("#VPNavScreen");
  await toggle.tap();
  assert.ok(await menu.isVisible());
  await menu.locator("summary").press("Enter");
  const sibling = id ? "/id/guide/sizes" : "/guide/sizes";
  assert.ok(await menu.locator(`a[href="${sibling}"]`).isVisible());
  await page.keyboard.press("Escape");
  assert.ok(await menu.isHidden());
  assert.ok(await toggle.evaluate((el) => el === document.activeElement));
}

async function checkCommands(page, id) {
  const guide = page.locator(".install-guide");
  const copy = guide.getByRole("button", {
    name: id ? "Salin perintah" : "Copy command",
  });
  const tabs = guide.locator(".tabs");
  await tabs.getByRole("radio", { name: "pnpm", exact: true }).focus();
  for (const command of ["pnpm add", "npm install", "yarn add", "bun add"]) {
    if (command !== "pnpm add") await page.keyboard.press("ArrowRight");
    const current = tabs.locator("input:checked + label");
    assert.equal(await current.innerText(), command.split(" ")[0]);
    const target = await current.boundingBox();
    assert.ok(target.width >= 44 && target.height >= 44);
    const expected = command + " blessing-ui";
    assert.equal(
      await guide.locator(".blocks pre:visible").innerText(),
      expected,
    );
    await page.keyboard.press("Tab");
    assert.ok(await copy.evaluate((el) => el === document.activeElement));
    await copy.press("Enter");
    assert.equal(await page.evaluate(() => window.copied), expected);
    await page.keyboard.press("Shift+Tab");
  }
  await tabs.locator("label").first().tap();
  assert.equal(
    await guide.locator(".blocks pre:visible").innerText(),
    "pnpm add blessing-ui",
  );
  await page.evaluate(() => {
    navigator.clipboard.writeText = async () => {
      throw new Error("Clipboard unavailable");
    };
  });
  await copy.tap();
  await guide.getByRole("button", { name: id ? "Pilih perintah" : "Select command" }).tap();
  assert.equal(
    await page.evaluate(() => getSelection().toString()),
    "pnpm add blessing-ui",
  );
  assert.equal(
    await guide.locator(".blocks [role=status]:visible").innerText(),
    id
      ? "Gagal menyalin. Tekan “Pilih perintah”, lalu gunakan Salin di perangkat Anda."
      : "Copy blocked. Choose “Select command”, then use Copy on your device.",
  );
  await page.evaluate(() => {
    navigator.clipboard.writeText = async (text) => {
      window.copied = text;
    };
  });
  const overflow = await guide
    .locator("pre:visible")
    .evaluateAll((blocks) =>
      blocks
        .filter((el) => el.scrollWidth > el.clientWidth)
        .map((el) => el.innerText),
    );
  assert.deepEqual(overflow, []);
}

async function checkExample(page, id) {
  const demo = page.locator(".first-button");
  const button = demo.getByRole("button");
  const status = demo.getByRole("status");
  const initial = id ? "Belum dibaca" : "Unread";
  assert.equal(await status.innerText(), initial);
  const target = await button.boundingBox();
  assert.ok(target.height >= 44 && target.width >= 44);
  await button.press("Enter");
  assert.equal(await status.innerText(), id ? "Sudah dibaca" : "Read");
  assert.equal(await button.innerText(), id ? "Urungkan" : "Undo");
  assert.ok(await button.evaluate((el) => el === document.activeElement));
  await button.press("Space");
  assert.equal(await status.innerText(), initial);
  await button.tap();
  await button.tap();
  assert.equal(await status.innerText(), initial);

  const code = page.locator(".install-code.language-svelte").first();
  await code
    .getByRole("button", { name: id ? "Salin kode" : "Copy code" })
    .tap();
  const source = readFileSync(
    `apps/docs/demos/FirstButton${id ? "Id" : ""}.svelte`,
    "utf8",
  );
  assert.equal(await page.evaluate(() => window.copied), source.trimEnd());
  await page
    .locator('.install-guide a[href$="/components/button"]')
    .press("Enter");
  await page.waitForURL(id ? "**/id/components/button" : "**/components/button");
  await ready(page);
  // WebKit includes the permalink's zero-width space in the heading.
  assert.match(
    await page.locator("h1#button").innerText(),
    /^Button[\s\u200b]*$/,
  );
}

async function checkMotion(page, url) {
  for (const [query, expected] of [
    ["", "bless-follow"],
    ["?expression=composition", "bless-frame"],
    ["?expression=dialogue", "bless-answer"],
    ["?expression=narration", "bless-read"],
    ["?expression=narration&motion=off", "none"],
  ]) {
    await page.goto(url + query);
    await ready(page);
    const button = page.locator(".first-button button");
    await button.press("Enter");
    const animation = () =>
      button.evaluate((el) => getComputedStyle(el, "::after").animationName);
    assert.equal(await animation(), expected);
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await animation(), "none");
    await page.emulateMedia({ reducedMotion: "no-preference" });
  }
}
