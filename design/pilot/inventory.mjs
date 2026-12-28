// Check the context on rendered roots. The source inventory separately checks every export.
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { expressions } from "./expression.ts";
import { start } from "./serve.mjs";

const demos = new URL("../../apps/docs/demos/", import.meta.url);
const deferred = ["AudioPlayer", "ReadingProgress", "ScrollTop"];
// BrowserBasic demonstrates browser runes with plain HTML.
const examples = readdirSync(demos).filter(
  (file) => file.endsWith("Basic.svelte") && file !== "BrowserBasic.svelte",
);
assert(examples.length > deferred.length);
for (const name of deferred) assert(examples.includes(name + "Basic.svelte"), name);
const server = await start(0, "../../packages/svelte/src/index.ts");
try {
  const { render } = await server.ssrLoadModule("svelte/server");
  const { default: Fixture } = await server.ssrLoadModule("/DemoFixture.svelte");
  for (const file of examples) {
    const { default: Demo } = await server.ssrLoadModule(fileURLToPath(new URL(file, demos)));
    for (const expression of expressions) {
      const { body } = render(Fixture, { props: { Demo, expression } });
      const tags = body.match(/<[^>]+ data-bless-expression="[^"]+"[^>]*>/g) ?? [];
      if (deferred.includes(file.replace(/Basic\.svelte$/, ""))) {
        assert.equal(tags.length, 0, file);
        continue;
      }
      assert(tags.length, file);
      for (const tag of tags) {
        assert(tag.includes('data-bless-expression="' + expression + '"'), file);
        assert(tag.includes('data-expression-motion="off"'), file);
      }
    }
  }
  console.log(
    examples.length - deferred.length + " examples inherited all four Expressions on the server",
  );
  await checkDeferred(server.resolvedUrls.local[0]);
} finally {
  await server.close();
}

async function checkDeferred(url) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(url + "inventory-fixture.html");
    for (const name of deferred) {
      for (const expression of expressions) {
        const demo = page.locator(`[data-example="${name}"][data-expected="${expression}"]`);
        const roots = demo.locator("[data-bless-expression]");
        await roots.first().waitFor({ state: "attached", timeout: 6000 });
        assert.equal(
          await roots.count(),
          await demo
            .locator(`[data-bless-expression="${expression}"][data-expression-motion="off"]`)
            .count(),
          name,
        );
      }
    }
    assert.deepEqual(errors, []);
    console.log(deferred.join(", ") + " inherited all four Expressions after mounting");
  } finally {
    await browser.close();
  }
}
