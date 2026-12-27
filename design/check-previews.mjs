import assert from "node:assert/strict";
import { chromium } from "playwright";
import { start as startHome } from "./home/serve.mjs";
import { start as startPilot } from "./pilot/serve.mjs";

// Keep the developer guide open while the studio and inventory change Svelte aliases.
const servers = [];
const browser = await chromium.launch();
try {
  const home = await startHome();
  servers.push(home);
  const guide = await browser.newPage();
  await guide.goto(home.resolvedUrls.local[0] + "#excerpt");
  await guide.locator(".source code").waitFor();

  const pilot = await startPilot();
  servers.push(pilot);
  const studio = await browser.newPage();
  const html = await studio.goto(pilot.resolvedUrls.local[0]);
  assert(html.ok(), "The studio must serve its rendered page");
  assert.match(await html.text(), /One extra hour/);
  await studio.waitForSelector("html[data-ready]");

  const inventory = await startPilot(0, "../../packages/svelte/src/index.ts");
  servers.push(inventory);
  assert.equal(
    new Set(servers.map((server) => server.config.cacheDir)).size,
    servers.length,
    "Each Vite configuration needs its own dependency cache",
  );
  await inventory.ssrLoadModule("/DemoFixture.svelte");
  for (const page of [guide, studio]) assert((await page.reload()).ok());
  await guide.locator(".source code").waitFor();
  await studio.waitForSelector("html[data-ready]");
  console.log("Guide and studio survived reload with the inventory server open");
} finally {
  await browser.close();
  await Promise.all(servers.map((server) => server.close()));
}
