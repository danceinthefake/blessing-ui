// Run pnpm docs:shots after pnpm docs:build. Pass "blocks" to skip the hero and social card.
import { chromium } from "playwright";
import { serve } from "vitepress";
import { copyFileSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { ready } from "../../../e2e/site.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const blocks = JSON.parse(readFileSync(root + "/.vitepress/blocks.json", "utf8"));
const port = 4179;
const preview = await serve({ root, port });
const browser = await chromium.launch();
try {
  for (const mood of ["light", "dark"]) {
    const page = await browser.newPage({
      viewport: { width: 800, height: 500 },
      deviceScaleFactor: 2,
      colorScheme: mood,
    });
    await page.addInitScript((theme) => {
      localStorage.setItem("bless-theme", theme);
      localStorage.setItem("vitepress-theme-appearance", theme);
    }, mood);
    for (const { slug } of blocks) {
      await visit(page, "/blocks/" + slug + "-frame");
      await page.screenshot({
        path: root + "/public/preview-" + slug + (mood === "dark" ? "-dark" : "") + ".png",
      });
    }
    if (!process.argv.includes("blocks")) {
      await page.setViewportSize({ width: 1280, height: 800 });
      await visit(page, "/blocks/site-full");
      await page.locator(".site-docs-link").evaluate((el) => el.remove());
      const name = "hero-" + mood + ".png";
      await page.screenshot({ path: root + "/public/" + name });
      copyFileSync(root + "/public/" + name, root + "/dist/" + name);
    }
    await page.close();
  }
  if (!process.argv.includes("blocks")) {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 2,
    });
    await visit(page, "/og");
    await page.locator(".og").screenshot({ path: root + "/public/og.png" });
  }
} finally {
  await browser.close();
  preview.server.close();
}

async function visit(page, path) {
  await page.goto("http://localhost:" + port + path);
  await ready(page);
  await page.evaluate(() => document.fonts.ready);
  // The offline adapters briefly display a loading state.
  await page.waitForTimeout(650);
}
