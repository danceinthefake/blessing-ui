// Block previews and the social card (og.png) for the docs site.
// Needs a built site: pnpm --filter docs build && node apps/docs/scripts/shots.mjs
import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(fileURLToPath(new URL("../../../package.json", import.meta.url)));
const { chromium } = require("playwright");
const app = fileURLToPath(new URL("..", import.meta.url));
const blocks = JSON.parse(
  readFileSync(new URL("../src/generated/blocks.json", import.meta.url), "utf8"),
);
const port = 4179;

const base = `http://localhost:${port}`;
// astro preview runs in the background; start it, then wait until it answers
const serve = async () => {
  spawn("pnpm", ["exec", "astro", "preview", "--port", String(port)], {
    cwd: app,
    stdio: "ignore",
  });
  for (let i = 0; i < 60; i++) {
    const up = await fetch(base).then(
      () => true,
      () => false,
    );
    if (up) return;
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`shots: no preview server at ${base}`);
};
const stop = () =>
  spawnSync("pnpm", ["exec", "astro", "preview", "stop"], { cwd: app, stdio: "ignore" });

const out = new URL("../public/", import.meta.url);
mkdirSync(out, { recursive: true });
await serve();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 800, height: 500 } });
  for (const block of blocks) {
    await page.goto(`${base}/blocks/${block.slug}-frame/`, {
      waitUntil: "networkidle",
    });
    await page.screenshot({ path: fileURLToPath(new URL(`preview-${block.slug}.png`, out)) });
  }
  console.log(`shots: ${blocks.length} previews`);

  // the 1200×630 social card, at twice the size for sharp text
  const card = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 2,
  });
  await card.goto(`${base}/og/`, { waitUntil: "networkidle" });
  await card.evaluate(() => document.fonts.ready);
  await card.locator(".og").screenshot({ path: fileURLToPath(new URL("og.png", out)) });
  console.log("shots: og.png");
} finally {
  await browser.close();
  stop();
}
