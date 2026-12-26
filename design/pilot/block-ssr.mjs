// Run after the package build. Use the shipped barrel and copied blocks together.
import { strict as assert } from "node:assert";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { expressions } from "./expression.ts";

const root = fileURLToPath(new URL("../../packages/svelte/", import.meta.url));
const workspace = createRequire(root + "package.json");
const { createServer } = await import(pathToFileURL(workspace.resolve("vite")).href);
const { svelte } = await import(
  pathToFileURL(workspace.resolve("@sveltejs/vite-plugin-svelte")).href
);
const deferred = ["health", "product", "profile", "station"];
const server = await createServer({
  root,
  configFile: false,
  plugins: [
    svelte(),
    {
      name: "block-test",
      configureServer(server) {
        server.middlewares.use("/test.html", (_, res) => {
          res.setHeader("Content-Type", "text/html");
          res.end('<!doctype html><html lang="en"><body></body></html>');
        });
      },
      resolveId(id) {
        if (id === "/mount.js") return id;
      },
      load(id) {
        if (id === "/mount.js") return 'export { mount, unmount } from "svelte";';
      },
    },
  ],
  resolve: {
    alias: [{ find: /^blessing-ui$/, replacement: root + "dist/index.js" }],
    dedupe: ["svelte"],
  },
  server: { host: "127.0.0.1", port: 0, hmr: false },
});
try {
  await server.listen();
  const { render } = await server.ssrLoadModule("svelte/server");
  const blocks = readdirSync(root + "../../apps/docs/blocks").filter((slug) =>
    existsSync(root + "../../apps/docs/blocks/" + slug + "/index.svelte"),
  );
  assert(blocks.length > 0);
  for (const slug of deferred) assert(blocks.includes(slug), slug);
  const registry = JSON.parse(readFileSync(root + "dist/blocks/blocks.json", "utf8"));
  assert.deepEqual(registry.map(({ slug }) => slug).sort(), blocks.sort());
  for (const slug of blocks) {
    const path = "blocks/" + slug + "/index.svelte";
    assert.equal(
      readFileSync(root + "dist/" + path, "utf8"),
      readFileSync(root + "../../apps/docs/" + path, "utf8"),
      "Rebuild " + slug,
    );
    const { default: Block } = await server.ssrLoadModule("/dist/blocks/" + slug + "/index.svelte");
    for (const expression of expressions) {
      const { body } = render(Block, { props: { expression, expressionMotion: false } });
      if (deferred.includes(slug)) {
        assert.equal(body.replace(/<!--.*?-->/gs, "").trim(), "", slug);
        continue;
      }
      const tags = body.match(/<[^>]+ data-bless-expression="[^"]+"[^>]*>/g) ?? [];
      assert(tags.length, slug);
      for (const tag of tags) {
        assert(tag.includes('data-bless-expression="' + expression + '"'), slug);
        assert(tag.includes('data-expression-motion="off"'), slug);
      }
      assert(!/\sexpression(motion)?=/i.test(body), slug);
    }
  }
  console.log(blocks.length - deferred.length + " blocks passed server checks");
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
    await page.goto(url + "test.html");
    for (const slug of deferred) {
      for (const expression of expressions) {
        await page.evaluate(
          async ({ slug, expression }) => {
            const { mount, unmount } = await import("/mount.js");
            if (window.block) await unmount(window.block);
            const { default: Block } = await import("/dist/blocks/" + slug + "/index.svelte");
            window.block = mount(Block, {
              target: document.body,
              props: { expression, expressionMotion: false },
            });
          },
          { slug, expression },
        );
        await page.waitForSelector('[data-bless-expression="' + expression + '"]', {
          state: "attached",
          timeout: 6000,
        });
        assert.equal(
          await page
            .locator(
              `[data-bless-expression]:not([data-bless-expression="${expression}"][data-expression-motion="off"]),[expression],[expressionmotion]`,
            )
            .count(),
          0,
          slug,
        );
      }
      console.log(slug + " passed after mounting");
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}
