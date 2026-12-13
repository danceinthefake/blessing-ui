// Block previews for the docs site.
// Needs a built site: pnpm --filter docs build && node apps/docs/scripts/shots.mjs
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(fileURLToPath(new URL("../../../package.json", import.meta.url)));
const { chromium } = require("playwright");
const app = fileURLToPath(new URL("..", import.meta.url));
const blocks = JSON.parse(readFileSync(new URL("../src/generated/blocks.json", import.meta.url), "utf8"));
const port = 4179;

const serve = () => {
  const child = spawn("pnpm", ["exec", "astro", "preview", "--port", String(port)], {
    cwd: app,
    stdio: "ignore",
  });
  return new Promise((resolvePromise, reject) => {
    const timer = setTimeout(() => resolvePromise(child), 4000);
    child.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
  });
};

const out = new URL("../public/", import.meta.url);
mkdirSync(out, { recursive: true });
const server = await serve();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 800, height: 500 } });
  for (const block of blocks) {
    await page.goto(`http://127.0.0.1:${port}/blocks/${block.slug}-frame/`, {
      waitUntil: "networkidle",
    });
    await page.screenshot({ path: fileURLToPath(new URL(`preview-${block.slug}.png`, out)) });
  }
  console.log(`shots: ${blocks.length} previews`);
} finally {
  await browser.close();
  server.kill();
}
