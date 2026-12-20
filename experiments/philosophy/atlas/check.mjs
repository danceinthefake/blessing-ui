import { chromium } from "playwright";
import assert from "node:assert/strict";
import { start } from "./serve.mjs";
import { once } from "node:events";
const server = start();
await once(server, "listening");
const browser = await chromium.launch();
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(2500);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e));
  await p.goto("http://127.0.0.1:" + server.address().port + "/");
  const go = async (n) => {
    await p.click('nav a[href="#' + n + '"]');
    await p.waitForSelector('nav a[href="#' + n + '"][aria-current]');
  };
  const count = await p.locator("nav a").count();
  for (let n = 6; n < 6 + count; n++) {
    await go(n);
    for (const width of [320, 768, 1280]) {
      await p.setViewportSize({ width, height: 840 });
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "overflow " + n + " " + width,
      );
    }
  }
  await go(6);
  await p.click("#blind");
  for (const n of ["0", "1", "2"]) {
    await p.selectOption("#language", n);
    await p.click("#cards button");
    assert.equal(await p.locator("#cards button:disabled").count(), 12);
    await p.click("#reset");
  }
  await p.selectOption("#version", "1");
  assert.equal(await p.locator(".e4").count(), 4);
  await go(7);
  await p.selectOption("#pace", "1");
  assert.equal(
    await p.evaluate(() => {
      document.querySelector("#replay").click();
      return document.getAnimations().length;
    }),
    5,
  );
  await p.locator(".e0 input").uncheck();
  assert.equal(
    await p.evaluate(() => {
      const b = document.querySelector("#toggle");
      b.click();
      b.click();
      return document.getAnimations().length;
    }),
    4,
  );
  await p.waitForTimeout(260);
  assert.equal(
    await p
      .locator(".demo p")
      .allTextContents()
      .then((a) => a.every((x) => x === "Unsaved changes")),
    true,
  );
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.click("#toggle");
  assert.equal(await p.evaluate(() => document.getAnimations().length), 0);
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await go(8);
  for (let m = 0; m < 3; m++) {
    await p.selectOption("#mood", String(m));
    for (let i = 0; i < 4; i++) {
      await p.selectOption("#expression", String(i));
      assert(
        (await p.locator("#tiles strong").allTextContents()).every(
          (t) => parseFloat(t) >= 7,
        ),
      );
    }
  }
  await p.selectOption("#mood", "0");
  await p.selectOption("#color", "1");
  assert.match(await p.locator("#tiles strong").nth(4).innerText(), /Below/);
  await go(9);
  await p.selectOption("#width", "1");
  for (const copy of ["0", "1"]) {
    await p.selectOption("#locale", copy);
    for (const style of ["0", "1", "2"]) {
      await p.selectOption("#icons", style);
      assert.equal(await p.locator("#specimens svg").count(), 8);
    }
    console.log(
      "260px",
      copy,
      await p.locator("#specimens output").allTextContents(),
    );
  }
  await p.check("#hide");
  assert.equal(await p.locator("#specimens button[aria-label]").count(), 8);
  await go(10);
  for (let i = 0; i < 6; i++) {
    await p.selectOption("#case", String(i));
    await p.locator("[name=pick]").first().check();
    if (i === 4) await p.locator("[name=pick]").last().check();
    await p.check("#lose");
    await p.click("#act");
    await p.click("#back");
    await p.click("#act");
    await p.click("#act");
    assert.equal(await p.innerText("#act"), "Check status");
    await p.evaluate(() => {
      for (let n = 0; n < 12; n++) {
        for (const [id, v] of [
          ["lang", Math.floor(n / 4)],
          ["exp", n % 4],
        ]) {
          const el = document.getElementById(id);
          el.selectedIndex = v;
          el.dispatchEvent(new Event("change", { bubbles: true }));
        }
        if (document.getElementById("act").textContent !== "Check status")
          throw Error("Lost pending task");
      }
    });
    await p.click("#act");
    assert.equal(await p.innerText("#act"), "Start over");
  }
  await p.click("#act");
  await p.locator("[name=pick]").last().check();
  await p.click("#act");
  await p.click("#act");
  assert.equal(await p.innerText("#act"), "Try again");
  await go(11);
  await p.fill("#search", "xyz");
  assert.match(await p.innerText("#links"), /No matches/);
  await p.fill("#search", "install");
  await p.click("#links button");
  await p.click("#reader button");
  await p.click("#reader button");
  await p.selectOption("#variant", "2");
  await p.click("#send");
  await p.click("#send");
  assert.equal(await p.innerText("#delivery"), "1 pending request");
  await p.click("#direct");
  assert.match(await p.innerText("#reader"), /Default button/);
  await p.click("#reader button");
  assert.equal(await p.inputValue("#variant"), "2");
  await p.click("#reply");
  assert.equal(await p.innerText("#delivery"), "1 receipt confirmed");
  await p.click('#reader [data-page="4"]');
  assert.equal(await p.locator("details").count(), 3);
  await go(12);
  await p.click("#later");
  await p.click("#next");
  await p.click("#next");
  await p.click("#next");
  assert.equal(await p.innerText("#next"), "Retry reply");
  await p.evaluate(() => {
    const set = (id, i) => {
      const el = document.getElementById(id);
      el.selectedIndex = i;
      el.dispatchEvent(new Event("change", { bubbles: true }));
    };
    for (let a = 0; a < 4; a++)
      for (let b = 0; b < 5; b++)
        for (let c = 0; c < 5; c++) {
          set("root", a);
          set("section", b);
          set("local", c);
          const scope = b ? b - 1 : a;
          if (
            +document.querySelector("[data-section]").dataset.section !==
              scope ||
            +document.querySelector("[data-component]").dataset.component !==
              (c ? c - 1 : scope)
          )
            throw Error("Bad inheritance");
          if (document.getElementById("next").textContent !== "Retry reply")
            throw Error("Lost recovery");
        }
  });
  for (const width of [320, 1280]) {
    await p.setViewportSize({ width, height: 820 });
    await p.evaluate(() => {
      const set = (id, i) => {
        const el = document.getElementById(id);
        el.selectedIndex = i;
        el.dispatchEvent(new Event("change", { bubbles: true }));
      };
      set("section", 0);
      set("local", 0);
      for (let a = 0; a < 4; a++)
        for (let b = 0; b < 6; b++)
          for (let c = 0; c < 3; c++) {
            set("root", a);
            set("palette", b);
            set("light", c);
            if (
              document.documentElement.scrollWidth > innerWidth ||
              document.querySelector(".pass").innerText !==
                "The last train left at six."
            )
              throw Error("Final layout or text changed");
          }
    });
  }
  await p.click("#next");
  await p.click("#next");
  assert.match(
    await p.innerText("#counts"),
    /Local edits · 1.*Reply attempts · 2/,
  );
  await p.click("#again");
  await p.uncheck("#fail");
  await p.click("#next");
  await p.click("#next");
  assert.equal(await p.innerText("#next"), "View receipt");
  await p.click("#again");
  await p.check("#fail");
  await p.click("#decline");
  await p.click("#next");
  await p.click("#next");
  assert.match(
    await p.innerText("#counts"),
    /Local edits · 0.*Reply attempts · 2/,
  );
  assert.equal(await p.innerText(".pass"), "The train left at six.");
  assert.deepEqual(errors, []);
  console.log("Passed studies 06–" + (5 + count));
} finally {
  await browser.close();
  server.close();
}
