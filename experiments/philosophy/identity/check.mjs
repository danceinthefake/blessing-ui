import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch();
try {
  for (const hasTouch of [true, false]) {
    const errors = [];
    const p = await browser.newPage({ hasTouch });
    p.setDefaultTimeout(3500);
    p.on("pageerror", (e) => errors.push(e));
    await p.goto("http://127.0.0.1:4287/");
    await p.waitForSelector("article");
    await p.evaluate(() => document.fonts.ready);
    for (const width of hasTouch
      ? [320, 375, 720, 971]
      : [970, 1000, 1151, 1280, 1440]) {
      await p.setViewportSize({ width, height: 850 });
      await p.evaluate(() => {
        const pick = (id, i) => {
          const el = document.getElementById(id);
          el.selectedIndex = i % el.length;
          el.dispatchEvent(new Event("change"));
        };
        for (let i = 0; i < 12; i++) {
          pick("language", Math.floor(i / 4));
          pick("expression", i);
          for (let j = 0; j < 7; j++) pick("field" + j, i + j);
          document.getElementById("colors").children[i % 6].click();
          document.getElementById("dark").click();
          if (document.documentElement.scrollWidth > innerWidth)
            throw Error("Page overflow " + innerWidth + " at " + i);
          for (const item of document.querySelectorAll(
            "article,.settings,aside,.sample,.actions,.passage",
          )) {
            if (item.scrollWidth > item.clientWidth + 2)
              throw Error(
                item.className + " overflow " + innerWidth + " at " + i,
              );
          }
        }
      });
    }
    await p.click("#reset");
    await p.click("#match");
    assert.equal(await p.innerText("#different"), "Matched pair");
    await p.click("#undo");
    await p.click("#swap");
    await p.click("#blind");
    assert(!(await p.locator(".art").first().isVisible()));
    await p.locator("[data-action=mark]").first().click();
    assert.equal(
      await p.locator("[data-action=mark][aria-pressed=true]").count(),
      2,
    );
    await p.locator("[data-action=read]").last().click();
    assert.equal(
      await p
        .getByText("One stop early", { exact: true })
        .and(p.locator("h2"))
        .count(),
      2,
    );
    await p.setViewportSize({ width: 375, height: 820 });
    await p.click("#expand");
    await p.selectOption("#field1", "2");
    await p.selectOption("#language", "2");
    await p.selectOption("#expression", "3");
    await p.locator("#colors button").last().click();
    await p.click("#dark");
    await p.click("#save");
    await p.fill("#label", "My pair");
    await p.click("form button");
    await p.reload();
    await p.click("#library");
    await p.getByText("My pair", { exact: true }).click();
    assert.equal(await p.inputValue("#field1"), "2");
    assert.equal(await p.inputValue("#language"), "2");
    assert.equal(await p.inputValue("#expression"), "3");
    assert.equal(
      await p.innerText("#paletteName").then((n) => n.toLowerCase()),
      "tomoya",
    );
    assert.equal(await p.getAttribute("#dark", "aria-pressed"), "true");
    await p.click("#library");
    await p.getByText("Remove", { exact: true }).click();
    await p.keyboard.press("Escape");
    assert.equal(await p.innerText("#count"), "0");
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForSelector("#replay:disabled");
    await p.locator("[data-action=read]").first().click();
    assert.equal(await p.evaluate(() => document.getAnimations().length), 0);
    assert.deepEqual(errors, []);
    await p.close();
  }
  console.log(
    "Passed layout, linked actions, editing, saved pairs and reduced motion.",
  );
} finally {
  await browser.close();
}
